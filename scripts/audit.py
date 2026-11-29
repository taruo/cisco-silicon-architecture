#!/usr/bin/env python3
"""Generate a reproducible research inventory; not an external fact check."""
import argparse
from collections import Counter, defaultdict
import json
from build import ROOT,load,plain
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
            "review_backlog":backlog}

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
