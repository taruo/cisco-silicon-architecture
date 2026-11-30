"""Explicit, evidence-scoped relations and a lossless reverse deployment index."""
import collections, html, json, pathlib, re
ROOT=pathlib.Path(__file__).resolve().parents[1]
def plain(s): return html.unescape(re.sub(r"<[^>]*>","",s))
def esc(s): return html.escape(str(s),quote=True)
def load_graph(): return json.loads((ROOT/"data/relations.json").read_text(encoding="utf-8"))
KINDS={"product_pid","product_family","module_pid","board_code","architecture","asic_family","cpu","phy","fpga","firmware_design","diagnostic","part_number"}
PREDICATES={"uses","supports","reports","marking","candidate_part"}
STATES={"documented":"資料記載","observed":"実機・資料観測","candidate":"候補","inferred":"算出・推定"}
def validate_graph(records,sources):
    g=load_graph()
    def require(ok,msg):
        if not ok: raise ValueError("Relations: "+msg)
    require(g["version"]=="1","schema version")
    ns=g["entities"]; rs=g["relations"]; nodes={n["id"]:n for n in ns}
    require(len(ns)==len(nodes),"duplicate node ID")
    require(len(rs)==len({r["id"] for r in rs}),"duplicate relation ID")
    for n in ns:
        require(set(n)=={"id","label","kind","scope"} and all(isinstance(n[k],str) and n[k] for k in n),"node fields")
        require(n["kind"] in KINDS and bool(re.fullmatch(r"[a-z0-9-]+",n["id"])),"node kind or ID")
    entries={r["id"]:r for r in records}; refs={s["id"] for s in sources}; seen=set(); used=set()
    for r in rs:
        require(set(r)=={"id","subject","predicate","object","role","quantity","certainty","entry_ids","source_ids","note"},"relation fields")
        require(bool(re.fullmatch(r"relation-\d+",r["id"])),"relation ID")
        require(r["subject"] in nodes and r["object"] in nodes and r["subject"]!=r["object"],"invalid endpoints "+r["id"])
        require(r["predicate"] in PREDICATES and r["certainty"] in STATES,"predicate/status")
        require(all(isinstance(r[k],str) and r[k] for k in ("role","note")),"role/note")
        require(r["quantity"] is None or (type(r["quantity"]) is int and r["quantity"]>0),"quantity")
        require(isinstance(r["entry_ids"],list) and r["entry_ids"] and set(r["entry_ids"])<=entries.keys(),"entry reference "+r["id"])
        require(isinstance(r["source_ids"],list) and r["source_ids"] and set(r["source_ids"])<=refs,"source reference "+r["id"])
        cited=set().union(*(set(re.findall(r'href="#(ref\d+)"',entries[e]["citations"])) for e in r["entry_ids"]))
        require(set(r["source_ids"])<=cited,"source not cited by supporting records "+r["id"])
        key=(r["subject"],r["predicate"],r["object"],r["role"])
        require(key not in seen,"duplicate edge"); seen.add(key); used.update((r["subject"],r["object"]))
    require(used==nodes.keys(),"orphan node")
    return g
def refs(ids):
    return " ".join('<a href="#'+esc(x)+'">['+esc(x[3:])+']</a>' for x in ids)
def graph_html(g):
    ns={n["id"]:n for n in g["entities"]}
    rows=[]
    for r in g["relations"]:
        a,b=(ns[r[k]] for k in ("subject","object"))
        key=" ".join((a["label"],b["label"],a["kind"],b["kind"],r["role"],r["note"],STATES[r["certainty"]]))
        cells=[esc(a["label"])+"<div class=\"sub\">"+esc(a["kind"])+"</div>",esc(b["label"])+"<div class=\"sub\">"+esc(b["kind"])+"</div>",esc(r["role"])+" / "+esc(r["predicate"]),esc(r["quantity"] if r["quantity"] is not None else "未確定"),esc(STATES[r["certainty"]])+"："+esc(r["note"]),refs(r["source_ids"])+"<div class=\"sub\">"+" ".join('<a href="#'+esc(e)+'">'+esc(e)+'</a>' for e in r["entry_ids"])+"</div>"]
        rows.append('<tr id="'+esc(r["id"])+'" data-relkey="'+esc(key)+'" data-relstate="'+esc(r["certainty"])+'">'+"".join("<td>"+x+"</td>" for x in cells)+"</tr>")
    return "".join(rows)
def deployment_html(entries):
    groups=collections.defaultdict(list)
    for r,title in entries: groups[plain(r["deployment"])].append((r,title))
    out=[]
    for dep,items in sorted(groups.items(),key=lambda x:x[0].casefold()):
        key=" ".join([dep]+[plain(r["name"])+" "+plain(r["classification"]) for r,_ in items])
        out.append('<details class="deploymententry" data-depkey="'+esc(key)+'"><summary><strong>'+esc(dep or "（機種表記なし）")+'</strong>　'+str(len(items))+'記録</summary><ul>'+"".join('<li><a class="deploymentlink" href="#'+esc(r["id"])+'">'+esc(plain(r["name"]))+'</a> — '+esc(plain(r["classification"]))+' <span class="sub">'+esc(title)+'</span></li>' for r,title in items)+"</ul></details>")
    return "".join(out)
