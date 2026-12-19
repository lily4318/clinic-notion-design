# Derived-sort candidate — original coverage repair
Trace: AUTO-20261219-1744-DERIVED-SORT-FULLTEXT
Actor: research-auto
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: Notion Docs https://developers.notion.com/custom-blocks/reference/data-source-queries ; accessed 2026-12-19; author/update date not displayed.
Baseline: b48f84d63c2e2be2aebe027406396b27591d167d
State: PARTIAL; slot: null; formal rounds: 0; unique sources: 0.
## Learn
Reopened original and read all extracted substantive lines 20–305 (312 total), including API signatures, subscription lifecycle, React, options, row limits, all filter tables, sorting, property support table, notes, date values, grants and related APIs. This closes the extracted-text gap in auto-20261219-1640-custom-block-derived-sort.md; visual completeness remains uncertified. Linked documents not counted.
## Distill
Lines 233, 265–274 distinguish native sorting of supported properties (empty values last in either direction) from unsupported derived-value sorting. Lines 127–128 establish that local sorting cannot repair an incomplete result. New composite counterexample: a grant ledger has 1000 matching rows, with the smallest remaining balance on the omitted row. Even correctly parsing every returned derived value and putting unknowns last yields a false global minimum if the 999-row snapshot hasMore=true. Offline synthetic example: {"returnedMin":2,"globalMin":1,"hasMore":true}. Prefer native view if adequate; otherwise label partial ranking or establish complete filtered coverage before ranking, without redundant business fields. Partition completeness and consistency are not guaranteed by this example. No native test.
## Compare
Read current same-source events: auto-20261219-0740-custom-block-query-clamp.md, auto-20261219-1040-custom-block-query-stale-error.md, auto-20261219-1240-custom-block-group-exact.md, auto-20261219-1440-custom-block-date-overlap.md, auto-20261219-1640-custom-block-derived-sort.md. The clamp event already covers completeness; derived-sort already covers numeric conversion and explicitly warns about global ordering. Therefore the composite example is a concrete illustration of existing principles, NOT a claim of new semantic novelty or independent reading slot. This event repairs original coverage rather than claiming another source. Global historical dedup and independent review remain pending.
## Next
Independent reviewer should assess the original derived-sort candidate with this coverage supplement, verify visual completeness and global novelty; do not count this repair as another R slot. No Notion/TEST, deployment, permissions, personal data or cost changes.
