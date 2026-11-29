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
