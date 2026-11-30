#!/usr/bin/env python3
import collections, html, json, pathlib, re, sys, subprocess
from relations import load_graph, graph_html, deployment_html
ROOT=pathlib.Path(__file__).resolve().parents[1]
def read(p): return (ROOT/p).read_text(encoding="utf-8")
def load(p): return json.loads(read(p))
def plain(s): return html.unescape(re.sub(r"<[^>]*>","",s))
def esc(s): return html.escape(str(s),quote=True)
FIELDS=("name","classification","deployment","description","citations")
def row(r):
    return '<tr data-evidence="'+esc(r["evidence"])+'" id="'+esc(r["id"])+'">'+"".join("<td>"+r[k]+"</td>" for k in FIELDS)+"</tr>"
def build():
    layout=read("research/layout.html")
    groups=dict(re.findall(r'<option value="([^"]+)">([^<]+)</option>',re.search(r'<select id="groupfilter">([\s\S]*?)</select>',layout)[1]))
    # Count figures by the actual containing catalog section, not cached HTML totals.
    figure_counts={}
    for m in re.finditer(r'<section\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)</section>',layout):
        markers=re.findall(r"<!--CATALOG:([\w-]+)-->",m[2])
        if markers:
            assert markers==[m[1]], ("catalog placement",m[1],markers)
            figure_counts[m[1]]=len(re.findall(r"<!--FIGURE:([\w-]+)-->",m[2]))
    # Update figure-index group totals without changing the labels or ordering.
    def figure_group(m):
        n=len(re.findall(r'href="#fig-[\w-]+"',m[3]))
        return m[1]+str(n)+m[2]+m[3]+m[4]
    layout=re.sub(r'(<details><summary>[^<]*（)\d+(図）</summary><div class="figureindex">)([\s\S]*?)(</div></details>)',figure_group,layout)
    catalogs={}
    entries=[]
    def catalog(m):
        k=m[1]; d=load("data/catalog/"+k+".json")
        assert d["section"]==k
        catalogs[k]=d
        entries.extend((r,plain(d["title"])) for r in d["records"])
        return "".join(map(row,d["records"]))
    layout=re.sub(r"<!--CATALOG:([\w-]+)-->",catalog,layout)
    figures=re.findall(r"<!--FIGURE:([\w-]+)-->",layout)
    layout=re.sub(r"<!--FIGURE:([\w-]+)-->",lambda m:read("diagrams/"+m[1]+".html"),layout)
    sources=load("data/sources.json")
    layout=layout.replace("<!--SOURCES-->","".join('<li id="'+esc(x["id"])+'">'+x["html"]+"</li>" for x in sources))
    index=collections.defaultdict(list)
    status={"official":"公式・一次資料","other":"実機・二次","pending":"部分・未確認"}
    for r,title in entries:
        name,kind,product,desc=(plain(r[k]) for k in FIELDS[:4])
        key=" ".join((name,kind,product,desc,title,plain(groups.get(r["index_group"],r["index_group"]))))
        refs=re.findall(r'href="#(ref\d+)"',r["citations"])
        cites=("出典："+ " ".join('<a href="#'+x+'">['+x[3:]+']</a>' for x in refs)) if refs else "索引行に直接の出典リンクなし"
        note=" · 留保記述あり" if r["caveat"] else ""
        attrs=" ".join('data-'+k+'="'+esc(v)+'"' for k,v in (("category",r["index_category"]),("group",r["index_group"]),("key",key),("note","1" if r["caveat"] else "0"),("source",r["evidence"])))
        index[name].append('<div class="indexrecord" '+attrs+'><a class="recordlink" href="#'+esc(r["id"])+'">'+esc(kind+" — "+product)+'</a><div class="sub">'+esc(title+" · "+status[r["evidence"]]+note)+'</div><p>'+esc(desc)+'</p><span class="sub">'+cites+'</span></div>')
    layout=layout.replace("<!--INDEX-->","".join('<details class="indexentry"><summary><strong>'+esc(name)+'</strong><span class="sub">'+str(len(items))+'記録</span></summary><div class="indexrecords">'+"".join(items)+'</div></details>' for name,items in sorted(index.items(),key=lambda kv:kv[0].casefold())))
    graph=load_graph()
    layout=layout.replace("<!--RELATIONS-->",graph_html(graph))
    layout=layout.replace("<!--DEPLOYMENT-->",deployment_html(entries))
    layout=layout.replace("<!--RELATION-COUNT-->",str(len(graph["relations"])))
    layout=layout.replace("<!--ENTITY-COUNT-->",str(len(graph["entities"])))
    group_counts=collections.Counter(r["index_group"] for r,_ in entries)
    layout=re.sub(r'(<details><summary>[^<]*（)\d+(行）</summary><div class="tocbody"><a href="#([^"]+)")',lambda m:m[1]+str(group_counts[m[3]])+m[2],layout)
    counts=collections.Counter(r["evidence"] for r,_ in entries)
    n=len(entries)
    layout=re.sub(r'<b>\d+</b><small>製品・技術カテゴリ',f'<b>{len(catalogs)}</b><small>製品・技術カテゴリ',layout)
    layout=re.sub(r'<b>\d+</b><small>索引行',f'<b>{n}</b><small>索引行',layout)
    layout=re.sub(r'<b>\d+</b><small>SVG構成図',f'<b>{len(figures)}</b><small>SVG構成図',layout)
    layout=re.sub(r'索引の根拠分類：公式・一次資料 \d+件 / 実機記録・技術資料 \d+件 / 部分確認・未確認 \d+件',f'索引の根拠分類：公式・一次資料 {counts["official"]}件 / 実機記録・技術資料 {counts["other"]}件 / 部分確認・未確認 {counts["pending"]}件',layout)
    layout=re.sub(r'索引\d+行：公式根拠あり\d+行、実機・二次資料等\d+行、未確認・部分確認\d+行。参照資料\d+件。',f'索引{n}行：公式根拠あり{counts["official"]}行、実機・二次資料等{counts["other"]}行、未確認・部分確認{counts["pending"]}行。参照資料{len(sources)}件。',layout)
    layout=re.sub(r'参照資料（\d+件、',f'参照資料（{len(sources)}件、',layout)
    def coverage(m):
        if m[2] not in catalogs: return m[0]
        rs=catalogs[m[2]]["records"]; c=collections.Counter(r["evidence"] for r in rs)
        return m[1]+"".join("<td>"+str(v)+"</td>" for v in (len(rs),c["official"],c["other"],c["pending"],figure_counts[m[2]]))+"</tr>"
    layout=re.sub(r'(<tr><td><a href="#([^"]+)">[^<]*</a></td>)(?:<td>\d+</td>){5}</tr>',coverage,layout)
    assert not re.search(r"<!--(?:CATALOG:|FIGURE:|SOURCES|INDEX)",layout)
    return layout
if __name__=="__main__":
    p=ROOT/"docs/full.html"; rendered=build()
    if "--check" in sys.argv:
        if p.read_text(encoding="utf-8")!=rendered: sys.exit("Run python3 scripts/build.py")
    else: p.write_text(rendered,encoding="utf-8")
    subprocess.run(["node",str(ROOT/"scripts/split-site.cjs")]+(["--check"] if "--check" in sys.argv else []),check=True)
