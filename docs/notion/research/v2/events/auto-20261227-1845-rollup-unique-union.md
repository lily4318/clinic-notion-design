# Unique rollup — union across batches
Trace: AUTO-20261227-1845-ROLLUP-UNIQUE-UNION
Canonical candidate: notion-dev:reference/property-item-object (existing AUTO-140).
Source: https://developers.notion.com/reference/property-item-object ; Notion Docs; author/update date not displayed; accessed 2026-12-27.
Supporting source: https://developers.notion.com/reference/retrieve-a-page-property (API version 2026-12-01).
Baseline: a65faeb315be35915c41a4e95221c5ec1e4fd104
State: PARTIAL; slot: null; formal credit 0; unique source credit 0.

## Learn
Read extracted original lines 22–244 (common fields, response types, status examples, pagination, formula and rollup); lines 242–243 specify unique/show_unique return underlying items, not computed results; dependency-limit unsupported has no usable value. Endpoint lines 583–625 confirm pagination and version. Interactive/visual completeness not independently verified.

## Distill
For a report counting distinct expense categories across batches, [A,B] and [B,C] each contain two distinct categories, but their union contains three, not four. Summing local distinct counts fails even when the underlying expense rows are disjoint. Use a union of canonical category identities over the complete eligible population, only when the intended metric is global distinct categories. If the metric is category-period occurrences, summing local distinct counts may be correct. Do not deduplicate expense rows by category when calculating expense totals. Identity mapping, null handling and native UI equivalence require separate verification; synthetic labels assume stable identities. Dependency-limit unsupported without usable values cannot be repaired by this method. No new database or redundant column needed.

## Compare
Read current related events and AUTO-140; earlier AUTO-141 distinguishes relation page identity from property identity. AUTO-140 already identifies unsupported unique functions; prior median and weighted-average events concern different aggregation semantics. This candidate adds the distinction between disjoint rows and overlapping category identities. Local comparison only, global semantic dedup pending. Checked paths: docs/notion/research/notion-deep-study-auto-20261123-0442-property-item-object-rollup.md; docs/notion/research/v2/events/auto-20261218-0040-status-rollup-localized-group.md; docs/notion/research/v2/events/auto-20261222-1240-custom-block-rollup-query-boundary.md; docs/notion/research/v2/events/auto-20261226-1644-unique-id-count-boundary.md; docs/notion/research/v2/events/auto-20261227-1543-rollup-weighted-average.md; docs/notion/research/v2/events/auto-20261227-1643-rollup-null-vs-zero.md; docs/notion/research/v2/events/auto-20261227-1743-rollup-median-batch-boundary.md.

## Offline calculation
[{"batches":[["A","B"],["B","C"]],"naive":4,"global":3},{"batches":[["A"],["B"]],"naive":2,"global":2},{"batches":[["A","A"],["A"]],"naive":2,"global":1},{"batches":[],"naive":0,"global":0}]
Synthetic set calculations only, not native API testing.

## Next
Independent review of identity semantics, source completeness and historical overlap; no self-acceptance. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
