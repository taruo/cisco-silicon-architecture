#!/usr/bin/env python3
"""Validate research data, reference integrity and checked-in output."""
from collections import Counter
from html.parser import HTMLParser
import re, subprocess
from build import ROOT, build, load, read
from relations import validate_graph

def require(condition, message):
    if not condition:
        raise ValueError(message)

# The local schemas deliberately use this small JSON Schema subset.
# Unknown schema keywords fail closed rather than silently skipping checks.
def check_schema(value, schema, path="$"):
    supported={"$schema","type","required","properties","items","enum","pattern","additionalProperties"}
    require(not set(schema)-supported, f"{path}: unsupported schema keywords {set(schema)-supported}")
    types={"object":dict,"array":list,"string":str,"boolean":bool,"null":type(None)}
    expected=schema.get("type")
    if expected:
        expected=[expected] if isinstance(expected,str) else expected
        require(any(type(value) is types[t] for t in expected), f"{path}: expected {expected}")
    if "enum" in schema:
        require(value in schema["enum"], f"{path}: invalid enum {value!r}")
    if "pattern" in schema:
        require(re.search(schema["pattern"],value) is not None, f"{path}: invalid pattern {value!r}")
    if isinstance(value,dict):
        props=schema.get("properties",{})
        require(not set(schema.get("required",[]))-set(value), f"{path}: missing required field")
        if schema.get("additionalProperties") is False:
            require(not set(value)-set(props), f"{path}: unexpected fields {set(value)-set(props)}")
        for key in value.keys() & props.keys():
            check_schema(value[key],props[key],f"{path}.{key}")
    if isinstance(value,list) and "items" in schema:
        for i,item in enumerate(value):
            check_schema(item,schema["items"],f"{path}[{i}]")

class Audit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=[]; self.links=[]; self.entries=[]; self.figures=[]; self.indexlinks=[]; self.deploymentlinks=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag=="a" and a.get("href","").startswith("#"):
            self.links.append(a["href"][1:])
            if a.get("class")=="recordlink": self.indexlinks.append(a["href"][1:])
            if a.get("class")=="deploymentlink": self.deploymentlinks.append(a["href"][1:])
        if tag=="tr" and "data-evidence" in a: self.entries.append(a.get("id"))
        if tag=="figure": self.figures.append(a.get("id"))

def references(markup):
    parser=Audit()
    parser.feed(markup)
    return [x for x in parser.links if re.fullmatch(r"ref\d+",x)]

def validate_data():
    layout=read("research/layout.html")
    schema=load("schema/catalog.schema.json")
    sources=load("data/sources.json")
    check_schema(sources,load("schema/sources.schema.json"),"data/sources.json")
    source_ids=[x["id"] for x in sources]
    require(len(source_ids)==len(set(source_ids)),"Duplicate source ID")
    known=set(source_ids)
    aliases={s["id"]:s["alias_of"] for s in sources if s["alias_of"]}
    for s in sources:
        require(not (s["url"] and s["alias_of"]),f'{s["id"]}: URL and alias are mutually exclusive')
        # Preserve the original source markup and require structured locators to agree.
        parser=SourceLinks()
        parser.feed(s["html"])
        require(parser.urls==([s["url"]] if s["url"] else []),f'{s["id"]}: URL metadata differs from HTML')
        require(references(s["html"])==([s["alias_of"]] if s["alias_of"] else []),f'{s["id"]}: alias metadata differs from HTML')
        if s["alias_of"]:
            require(s["alias_of"] in known,f'{s["id"]}: unknown alias target')
    for origin in aliases:
        visited=set(); current=origin
        while current in aliases:
            require(current not in visited,f"{origin}: source alias cycle")
            visited.add(current); current=aliases[current]
    catalogs={}; data=[]
    for p in sorted((ROOT/"data/catalog").glob("*.json")):
        d=load(p.relative_to(ROOT))
        check_schema(d,schema,str(p.relative_to(ROOT)))
        require(d["section"]==p.stem,f"{p}: section/file mismatch")
        catalogs[p.stem]=d
        data.extend(d["records"])
    ids=[r["id"] for r in data]
    require(len(ids)==len(set(ids)),"Duplicate record ID")
    groups=set(re.findall(r'<option value="([^"]+)">',re.search(r'<select id="groupfilter">([\s\S]*?)</select>',layout)[1]))-{"all"}
    for r in data:
        require(r["index_group"] in groups,f'{r["id"]}: invalid index group')
        refs=references(r["citations"])
        require(set(refs)<=known,f'{r["id"]}: unknown source ID {set(refs)-known}')
        require(refs or r["evidence"]=="pending",f'{r["id"]}: non-pending record without source reference')
    markers=re.findall(r"<!--CATALOG:([\w-]+)-->",layout)
    require(Counter(markers)==Counter(catalogs.keys()),"Catalog placeholders must occur exactly once")
    coverage=re.search(r'<div class="panel" id="coverage">([\s\S]*?)</table>',layout)[1]
    coverage_ids=re.findall(r'<tr><td><a href="#([^"]+)">',coverage)
    require(Counter(coverage_ids)==Counter(catalogs.keys()),"Coverage rows must occur exactly once per catalog")
    figures=re.findall(r"<!--FIGURE:([\w-]+)-->",layout)
    expected_figures=[p.stem for p in (ROOT/"diagrams").glob("*.html")]
    require(Counter(figures)==Counter(expected_figures),"Figure placeholders must occur exactly once")
    index=re.search(r'<section\b[^>]*id="figures"[^>]*>([\s\S]*?)</section>',layout)[1]
    index_ids=re.findall(r'href="#(fig-[\w-]+)"',index)
    require(Counter(index_ids)==Counter(figures),"Figure index must list each figure exactly once")
    validate_graph(data,sources)
    for marker in ("<!--SOURCES-->","<!--INDEX-->","<!--RELATIONS-->","<!--DEPLOYMENT-->"):
        require(layout.count(marker)==1,f"{marker} must occur exactly once")
    return data,sources,figures

class SourceLinks(HTMLParser):
    def __init__(self):
        super().__init__(); self.urls=[]
    def handle_starttag(self,tag,attrs):
        href=dict(attrs).get("href","")
        if tag=="a" and href.startswith(("http://","https://")):
            self.urls.append(href)

def validate(content,data,sources,figures):
    a=Audit(); a.feed(content)
    dup=[i for i,c in Counter(a.ids).items() if c>1]
    require(not dup,f"Duplicate HTML IDs: {dup}")
    require(not set(a.links)-set(a.ids),f"Broken anchors: {set(a.links)-set(a.ids)}")
    ids=[r["id"] for r in data]
    require(Counter(a.entries)==Counter(ids)==Counter(a.indexlinks)==Counter(a.deploymentlinks),"Record/index/deployment mismatch")
    require({s["id"] for s in sources}<=set(a.ids),"Missing source anchors")
    require(Counter(a.figures)==Counter(figures),"Rendered figure mismatch")
    print(f"OK: {len(ids)} records, {len(a.figures)} figures, {len(sources)} sources")

if __name__=="__main__":
    data,sources,figures=validate_data()
    rendered=build()
    checked=read("docs/full.html")
    require(checked==rendered,"Checked-in docs/full.html is stale; run python3 scripts/build.py")
    validate(rendered,data,sources,figures)
    subprocess.run(["node",str(ROOT/"scripts/split-site.cjs"),"--check"],check=True)
