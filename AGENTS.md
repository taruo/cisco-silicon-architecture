# Research and editing rules

- Edit data/catalog/*.json, data/sources.json, diagrams/*.html, and research/layout.html; regenerate docs/index.html.
- Preserve all established entry, reference, section and figure IDs. Assign unique IDs to new records. Do not erase prior research without justification.
- Distinguish silicon, board, product PID, logical function, diagnostic identifier, driver, and physical part number. Same name and function do not establish identical physical die, mask or stepping.
- Cite primary sources, including URL and page or slide when available. Retain contradictory sources and explicit uncertainty. Do not invent sources or product mappings. Distinguish patents from shipped silicon.
- Use Japanese descriptions and original technical names. No internal work-history commentary in reader-facing prose.
- Match the depth of the strongest existing product sections where evidence permits. Insert new evidence in the relevant chapter, not at the end.
- Raw HTML fields are limited to trusted reference markup. Do not insert remote scripts or active content from sources.
- When adding sections or figures, update layout/navigation/figure index/coverage as needed. Run python3 scripts/build.py and python3 scripts/validate.py before committing.
- Do not change repository visibility, license or Pages settings without owner direction.

- For source records, retain id and html; keep the structured URL or alias_of synchronized with the reference markup. Set unknown metadata to null and access_status to not_checked until actually checked. Do not infer publisher or authority from a domain alone. Record verification date only after checking the source.
- Never merge identical URLs or silicon names solely on string equality. Preserve stable IDs and document the scope of individual claims.
- Run python3 -m unittest discover -s scripts -p 'test_*.py', python3 scripts/build.py --check (after regenerating), and python3 scripts/audit.py --output research-audit.json. The audit is an inventory, not a fact check.
- Follow research/ROADMAP.md for technical research priorities; preserve existing evidence and explicitly distinguish unknown from inapplicable.

- reference_label and evidence_scope preserve the existing bibliographic label and claimed scope; they do not assert independent verification. Record exact page/slide/section in locator when known. Distinguish publication_date from updated_at; do not promote a community discussion or independent article to official evidence solely because it is hosted by Cisco or cites Cisco.
