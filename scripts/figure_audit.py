#!/usr/bin/env python3
"""Inventory figure structure and review flags; never marks external facts verified."""
import argparse
from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json, re
from pathlib import Path
from xml.etree import ElementTree as ET
from build import ROOT, read, load, plain

MANUAL = "research/figure-review-notes.json"
LEDGER = "research/FIGURE-AUDIT.json"

class Placement(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.placements = {}
    def handle_starttag(self, tag, attrs):
        if tag in ("section", "article", "div"):
            self.stack.append((tag, dict(attrs).get("id")))
    def handle_endtag(self, tag):
        if tag in ("section", "article", "div"):
            if self.stack and self.stack[-1][0] == tag:
                self.stack.pop()
    def handle_comment(self, value):
        m = re.fullmatch(r"FIGURE:([\w-]+)", value)
        if m:
            if m[1] in self.placements:
                raise ValueError("duplicate figure placement " + m[1])
            self.placements[m[1]] = [i for _, i in self.stack if i]

def grab(text, tag):
    m = re.search(r"<"+tag+r"\b[^>]*>([\s\S]*?)</"+tag+r">", text, re.I)
    return m[1] if m else ""

def report():
    layout = read("research/layout.html")
    p = Placement()
    p.feed(layout)
    sources = {x["id"]: x for x in load("data/sources.json")}
    def status(id):
        seen = set()
        while id in sources and sources[id].get("alias_of") and id not in seen:
            seen.add(id)
            id = sources[id]["alias_of"]
        return sources.get(id, {}).get("access_status", "missing")
    manual = load(MANUAL)
    paths = {x.stem:x for x in (ROOT/"diagrams").glob("*.html")}
    if set(paths) != set(p.placements) or not set(manual) <= set(paths):
        raise ValueError("figure files, placement or manual review IDs differ")
    rows = []
    for id, where in p.placements.items():
        path = paths[id]
        raw = path.read_text(encoding="utf-8")
        caption = plain(grab(raw, "figcaption")).strip()
        title = plain(grab(raw, "h6")).strip()
        refs = list(dict.fromkeys(re.findall(r'href="#(ref\d+)"', raw)))
        svg = re.search(r"<svg\b[\s\S]*?</svg>", raw, re.I)
        labels = [plain(x).strip() for x in re.findall(r"<text\b[^>]*>([\s\S]*?)</text>", raw)]
        numeric = [x for x in labels if re.search(r"\d", x) and re.search(r"(?i)(?:[kmgt]?(?:bps|bpps|pps|bit|byte|hz)|[kmgt]b\b|[0-9]\s*[GT]\b|[××]|ポート|コア|スレッド|[0-9]\s*nm\b|[0-9]\s*W\b|GbE|GE\b)", x)]
        flags = []
        if not title or not caption: flags.append("missing_title_or_caption")
        if not refs: flags.append("no_direct_figure_reference")
        elif all(status(r) not in ("accessible", "redirected") for r in refs): flags.append("no_access_confirmed_reference_in_metadata")
        if any(r not in sources for r in refs): flags.append("unknown_reference")
        if not svg: flags.append("no_svg")
        view = re.search(r'viewbox="([^"]+)"', raw, re.I)
        if not view: flags.append("missing_viewbox")
        if not re.search(r'aria-label="[^"]+"', raw): flags.append("missing_aria_label")
        paths_count = len(re.findall(r"<(?:path|line|polyline)\b", raw))
        # SVG arrows can be hand-drawn paths, not just marker-end.
        if paths_count and not re.search(r"矢印|破線|実線|接続|経路|順序|比較|対応|配線|転送|流れ|遷移|段階",caption):
            flags.append("line_semantics_not_explicit_in_caption_candidate")
        if re.search(r"機能分担を示す模式図。物理接続や個数は機種依存", caption):
            flags.append("generic_caption_candidate")
        if numeric: flags.append("quantitative_labels_review_required")
        if svg:
            try: ET.fromstring(svg[0])
            except ET.ParseError: flags.append("svg_xml_parse_candidate")
        digest = sha256(raw.encode()).hexdigest()
        review = manual.get(id, {})
        # Explicit review statuses are scoped to the exact reviewed source.
        if review and review.get("sha256") != digest:
            flags.append("manual_review_stale")
            review = {}
        rows.append({"id":id,"path":path.relative_to(ROOT).as_posix(),"placement_ids":where,"title":title,
            "caption":caption,"refs":refs,"reference_status_from_metadata":{r:status(r) for r in refs},
            "viewbox":view[1] if view else None,"labels":labels,"quantitative_label_candidates":numeric,
            "line_element_count":paths_count,"mechanical_flags":flags,"sha256":digest,
            "review_status":review.get("review_status","pending"),
            "review_note":review.get("review_note",""),
            "external_source_review":review.get("external_source_review","not_checked"),
            "visual_review":review.get("visual_review","not_checked"),
            "quantitative_review":review.get("quantitative_review","not_checked"),
            "quantitative_note":review.get("quantitative_note","")})
    return {"scope":"Mechanical inventory, not claim/source/visual verification. Reference status is stored metadata only.",
        "figure_count":len(rows),"flags":dict(sorted(Counter(f for r in rows for f in r["mechanical_flags"]).items())),
        "review_status":dict(sorted(Counter(r["review_status"] for r in rows).items())),
        "quantitative_review_status":dict(sorted(Counter(r["quantitative_review"] for r in rows if r["quantitative_label_candidates"]).items())), "figures":rows}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check",action="store_true")
    args=parser.parse_args()
    result=report()
    body=json.dumps(result,ensure_ascii=False,indent=2)+"\n"
    target=ROOT/LEDGER
    if args.check:
        if target.read_text(encoding="utf-8") != body:
            raise SystemExit("Stale figure ledger: run python3 scripts/figure_audit.py")
    else: target.write_text(body,encoding="utf-8")
    print(json.dumps({k:v for k,v in result.items() if k!="figures"},ensure_ascii=False))

if __name__=="__main__": main()
