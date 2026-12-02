# Research and editing rules

- At the start of every continuation, read [research/TASKS.md](research/TASKS.md) from the latest main branch. It is the canonical current task/progress ledger. Follow the next-action entry and task dependencies unless the user gives a new priority. Check the detailed review backlog when working on T11. Update task status, completion evidence, remaining checks and next action at the end of every work session, including partial or blocked sessions. Preserve stable task IDs and completed entries; do not treat dated audit snapshots as current progress. Fetch the latest file SHA before editing and re-read main after committing. Do not mark unverified checks complete.

- Before editing research content, navigation, figures or technical prose, read [research/EDITORIAL-GUIDELINES.md](research/EDITORIAL-GUIDELINES.md) and apply its editorial standards, product-page structure, evidence rules and audit workflow. Record completed audit scope and remaining issues separately from reader-facing prose; never mark unchecked items complete.

- Edit data/catalog/*.json, data/sources.json, diagrams/*.html, and research/layout.html; regenerate docs/full.html and all split pages under docs/ via scripts/build.py.
- Preserve all established entry, reference, section and figure IDs. Assign unique IDs to new records. Do not erase prior research without justification.
- Distinguish silicon, board, product PID, logical function, diagnostic identifier, driver, and physical part number. Same name and function do not establish identical physical die, mask or stepping.
- Cite primary sources, including URL and page or slide when available. Retain contradictory sources and explicit uncertainty. Do not invent sources or product mappings. Distinguish patents from shipped silicon.
- Use Japanese descriptions and original technical names. No internal work-history commentary in reader-facing prose.
- Match the depth of the strongest existing product sections where evidence permits. Insert new evidence in the relevant chapter, not at the end.
- Raw HTML fields are limited to trusted reference markup. Do not insert remote scripts or active content from sources.
- When adding sections or figures, update layout/navigation/figure index/coverage as needed. Run python3 scripts/build.py and python3 scripts/validate.py before committing (Python 3 and Node.js >=18, no external packages).
- Do not change repository visibility, license or Pages settings without owner direction.

- For source records, retain id and html; keep the structured URL or alias_of synchronized with the reference markup. Set unknown metadata to null and access_status to not_checked until actually checked. Do not infer publisher or authority from a domain alone. Record verification date only after checking the source.
- Never merge identical URLs or silicon names solely on string equality. Preserve stable IDs and document the scope of individual claims.
- Run python3 -m unittest discover -s scripts -p 'test_*.py', python3 scripts/build.py --check (after regenerating), and python3 scripts/audit.py --output research-audit.json. The audit is an inventory, not a fact check.
- Follow research/ROADMAP.md for technical research priorities; preserve existing evidence and explicitly distinguish unknown from inapplicable.

- reference_label and evidence_scope preserve the existing bibliographic label and claimed scope; they do not assert independent verification. Record exact page/slide/section in locator when known. Distinguish publication_date from updated_at; do not promote a community discussion or independent article to official evidence solely because it is hosted by Cisco or cites Cisco.

- Separate public architecture/family names (UADP, EARL, QFP, Cloud Scale, Silicon One), public ASIC generation/part names, internal ASIC codenames, product/board codenames, and diagnostic or functional names. UADP is both a public architecture and ASIC family name, not a synonym for every physical Doppler die. In lineage tables and diagrams, compare like levels in separate fields; do not use arrows as proof of direct die inheritance. Use index_category=architecture for standalone architecture/family records, silicon for individual ASIC generations/parts/codenames when supported; retain caveats for uncertain identities.

- Distinguish common hardware architecture (e.g. HULC), product development project/release (LOTR, MIRAGE), module codename (WALL-E), silicon codename and software release train (AMUR). A source-tree path or CLI hostname supports an identifier but not universal hardware membership or physical-die identity. Distinguish NG3K platform from the NGWC program.

- Keep shared software build targets and UnifiedPlatformList separate from individual product/platform identity. A package's supported-platform list is not a PID mapping. Distinguish configurable hostname/description examples from explicitly identified platforms, and preserve uncertain containment (PIXAR vs INCREDIBLES, EDISON vs ARCHIMEDES).

- Treat OSS-disclosure configuration tables (mem_table.txt) as primary evidence for CHAS/ALIAS/RPBOARDTYPE and configured memory, not proof of commercial shipment, physical ASIC identity, or universal product support. Mark extracted-text-only sources and screenshot failures; distinguish historical design plans from shipped hardware.

- Maintain research/RECOVERY-AUDIT.md when recovering prior research. Preserve recovered entry IDs and provenance; use scripts/test_recovery.py as a regression guard. Record unresolved prior claims, rather than treating an unavailable source as proof of absence.

- Maintain data/relations.json with stable IDs, explicit relation-level source and entry references, and uncertainty. Never turn the original deployment text index into asserted physical BOM relations. Run relation validation and preserve candidate/observed/inferred status. The audit snapshot is not a fact-check certificate.

- Keep the public navigation organized by product application (LAN switching, data center, enterprise WAN, service provider, security, wireless), not rebrandable product brands. Maintain the page-boundary mapping in scripts/split-site.cjs and regenerate the portal, all split pages, the legacy-anchor map and sitemap; never edit generated HTML directly. The full.html output retains the original self-contained reference. Preserve all stable IDs, including those used by old index.html URLs. Do not remove generated pages without checking inbound URLs.

- Public split-page reading order: overview and comparison, representative diagram and explanatory prose, then the complete collapsible identifier catalog. Maintain overviewData and the technology overview page map in scripts/split-site.cjs; use stable links to evidence-bearing sections/figures rather than duplicating or inventing record data. Keep the original full.html offline reference unchanged by presentation-only changes. Preserve anchor redirects when moving navigation or methodology content. Distinguish editorial summaries from newly sourced research.

- To prevent avoidable CI failure notifications, keep incomplete source/catalog/diagram edits on a research branch without an open PR. Regenerate checked-in HTML and the figure/evidence ledgers as applicable, then run the full required validation and tests before opening a PR. If a temporary branch-scoped generation workflow is needed, remove it after successful generation and before opening the PR. Confirm required PR CI passes at the final head before merging. For experimental benchmarks, record measured results and rejected hypotheses explicitly; do not silence required CI failures or mark failed compatibility checks as passed. Do not change owner notification settings. Prefer a single coherent validated batch over intermediate PR updates.

- Source-access metadata changes also invalidate the generated figure ledger even when no diagram changes. Before running unittest or figure_audit.py --check on changed source metadata, run python3 scripts/build.py and python3 scripts/figure_audit.py; commit research/FIGURE-AUDIT.json along with generated HTML and the evidence inventory. Do not change manual review statuses or diagram digests merely because access metadata changes.
