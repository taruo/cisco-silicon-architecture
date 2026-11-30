#!/usr/bin/env python3
"""Generate a reproducible research inventory; not an external fact check."""
import argparse
from collections import Counter, defaultdict
import json, re
from build import ROOT,load,plain,read
from relations import load_graph
from validate import validate_data,references

def report():
    data,sources,figures=validate_data()
    by_section={}
    backlog=[]
    used=Counter()
    for p in sorted((ROOT/"data/catalog").glob("*.json")):
        rows=load(p.relative_to(ROOT))["records"]
        counts=Counter(r["evidence"] for r in rows)
        by_section[p.stem]={"records":len(rows),**{k:counts[k] for k in ("official","other","pending")},
                            "caveats":sum(r["caveat"] for r in rows),
                            "without_direct_source":sum(not references(r["citations"]) for r in rows)}
        for r in rows:
            refs=references(r["citations"]); used.update(refs)
            if r["evidence"]=="pending" or not refs or r["caveat"]:
                backlog.append({"id":r["id"],"section":p.stem,"name":plain(r["name"]),
                                "evidence":r["evidence"],"caveat":r["caveat"],"source_ids":refs})
    urls=defaultdict(list)
    for s in sources:
        if s["url"]: urls[s["url"]].append(s["id"])
    # Every catalog row and source is scanned. Source reachability is previous metadata,
    # not a live network check. Include body/figure/relationship references as well.
    body_refs=Counter(references(read("research/layout.html")))
    for p in (ROOT/"diagrams").glob("*.html"): body_refs.update(references(p.read_text(encoding="utf-8")))
    graph=load_graph()
    relation_refs=Counter(x for r in graph["relations"] for x in r["source_ids"])
    all_used=used+body_refs+relation_refs
    # Follow aliases without treating URL duplicates as interchangeable evidence.
    by_id={x["id"]:x for x in sources}
    for src in list(all_used):
        cur=src
        while cur in by_id and by_id[cur]["alias_of"]:
            cur=by_id[cur]["alias_of"]; all_used[cur]+=1
    def resolved_status(src):
        while by_id[src]["alias_of"]: src=by_id[src]["alias_of"]
        return by_id[src]["access_status"]
    names=defaultdict(list); deploy=Counter(); review=[]
    for r in data:
        names[plain(r["name"]).casefold()].append(r["id"])
        deploy[plain(r["deployment"])]+=1
        refs=references(r["citations"])
        statuses=[resolved_status(x) for x in refs]
        flags=[]
        if not refs: flags.append("no_direct_source")
        if refs and all(v not in ("accessible","redirected") for v in statuses): flags.append("no_access_confirmed_source")
        if not r["caveat"] and re.search(r"未確認|未確定|未特定|候補|不明|断定しない",plain(r["description"])): flags.append("caveat_text_mismatch_candidate")
        if flags: review.append({"id":r["id"],"name":plain(r["name"]),"flags":flags,"sources":refs})
    source_review=[{"id":x["id"],"status":x["access_status"],"missing":[k for k in ("publisher","document_type","locator","verified_at") if not x.get(k)]} for x in sources if x["access_status"]!="accessible" or any(not x.get(k) for k in ("publisher","document_type","locator","verified_at"))]
    counts=Counter(r["evidence"] for r in data)
    return {"records":len(data),"catalogs":len(by_section),"figures":len(figures),"sources":len(sources),
            "evidence":dict(sorted(counts.items())),
            "caveats":sum(r["caveat"] for r in data),
            "without_direct_source":sum(not references(r["citations"]) for r in data),
            "sections":by_section,"source_access_status":dict(Counter(s["access_status"] for s in sources)),
            "source_metadata_coverage":{k:sum(bool(s.get(k)) for s in sources) for k in ("reference_label","evidence_scope","publisher","document_type","publication_date","updated_at","locator","verified_at","archive_url")},
            "duplicate_source_urls":{k:v for k,v in sorted(urls.items()) if len(v)>1},
            "source_aliases":{s["id"]:s["alias_of"] for s in sources if s["alias_of"]},
            "not_directly_cited_by_catalog_records":[s["id"] for s in sources if not used[s["id"]]],
            "review_backlog":backlog,
            "normalized_graph":{"entities":len(graph["entities"]),"relations":len(graph["relations"]),"certainty":dict(Counter(r["certainty"] for r in graph["relations"])),"covered_entry_ids":len({e for r in graph["relations"] for e in r["entry_ids"]})},
            "deployment_index":{"distinct_original_labels":len(deploy),"records":sum(deploy.values())},
            "repeated_names_casefold":{k:v for k,v in sorted(names.items()) if len(v)>1},
            "not_cited_in_catalog_body_figures_or_relations":[x["id"] for x in sources if not all_used[x["id"]]],
            "mechanical_review_flags":dict(Counter(flag for r in review for flag in r["flags"])),
            "mechanical_review_records":review,"source_review":source_review,
            "scope_note":"All catalog records and source metadata scanned mechanically; not a live link check or claim-by-claim external fact check."}

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output",help="Write JSON to a file instead of stdout")
    args=parser.parse_args()
    result=json.dumps(report(),ensure_ascii=False,indent=2)+"\n"
    if args.output:
        from pathlib import Path
        Path(args.output).write_text(result,encoding="utf-8")
    else:
        print(result,end="")
