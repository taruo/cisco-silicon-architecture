#!/usr/bin/env python3
from collections import Counter
from html.parser import HTMLParser
from build import ROOT,build,load
class Audit(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=[]; self.links=[]; self.entries=[]; self.figures=[]; self.indexlinks=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag=="a" and a.get("href","").startswith("#"):
            self.links.append(a["href"][1:])
            if a.get("class")=="recordlink": self.indexlinks.append(a["href"][1:])
        if tag=="tr" and "data-evidence" in a: self.entries.append(a["id"])
        if tag=="figure": self.figures.append(a.get("id"))
def validate(content):
    a=Audit(); a.feed(content)
    dup=[i for i,c in Counter(a.ids).items() if c>1]
    assert not dup,dup
    assert not set(a.links)-set(a.ids),set(a.links)-set(a.ids)
    data=[r for p in (ROOT/"data/catalog").glob("*.json") for r in load(p.relative_to(ROOT))["records"]]
    ids=[r["id"] for r in data]
    assert len(ids)==len(set(ids))
    assert Counter(a.entries)==Counter(ids)==Counter(a.indexlinks)
    refs=[x["id"] for x in load("data/sources.json")]
    assert len(refs)==len(set(refs)) and set(refs)<=set(a.ids)
    assert all(r["evidence"] in {"official","other","pending"} for r in data)
    assert set(a.figures)=={p.stem for p in (ROOT/"diagrams").glob("*.html")}
    print(f"OK: {len(ids)} records, {len(a.figures)} figures, {len(refs)} sources")
if __name__=="__main__":
    validate(build())
    validate((ROOT/"docs/index.html").read_text(encoding="utf-8"))
