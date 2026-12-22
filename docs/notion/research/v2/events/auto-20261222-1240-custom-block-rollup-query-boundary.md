# Custom block rollup — readable does not imply queryable
Trace: AUTO-20261222-1240-CUSTOM-BLOCK-ROLLUP-QUERY-BOUNDARY
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: 2afafe0243341abe5baae3c0239400570984d2e2
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Direct original opened, 312 extracted lines; read substantive lines 21–305 in overlapping windows, including declarations, lifecycle, filters, sorts, property support, date values and grants. Visual completeness not certified. Lines 266–274: formula and rollup are exposed as stored text, not evaluated on read; both lack SDK filter and sort support. Lines 127–128: maximum 999 rows, no cursor/offset, use smaller filtered subsets when more rows match.

## Distill
Reject prior candidate of blank versus zero alone: AUTO-116 and AUTO-139 already cover that semantic risk. New candidate combines capability and completeness: a synthetic grant ledger with 1,200 matching applications displays remaining quota from a rollup. Sorting the first 999 rows locally and selecting the lowest quota cannot establish the globally lowest quota, even though the rollup is readable. A row outside that subset could have a lower value. Partition by an existing supported property (e.g. period) only if subsets cover the intended population and each is complete; otherwise label the result partial. Do not create a duplicate persisted quota merely to make it sortable without proving necessity. Stored text is not a typed numeric contract; parse only known representations. This applies to custom block SDK, not all REST or native Notion views. Partitioning does not establish atomic snapshot consistency or access completeness.

## Compare
Read AUTO-116 relations-rollups-revisit, AUTO-138 relations-rollups-full-section-audit, AUTO-139 formula-empty-zero-audit, AUTO-140 property-item-object-rollup, localized status rollup event, query clamp, stale error, formula empty clears target, and query options snapshot. AUTO-138 describes native rollup sorting and AUTO-140 REST aggregation; neither is the SDK capability boundary. Clamp event addresses truncation, not ranking on an unsupported sort field. Latest main screened 11 related event texts; global semantic dedup and independent acceptance remain pending. Same source, no slot claimed.

## Next
Independent review of the combined unsupported-sort and incomplete-population counterexample versus prior query and rollup studies; certify visual completeness. No native test. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
