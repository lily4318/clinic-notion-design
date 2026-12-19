# Custom block derived values — numeric ordering boundary
Trace: AUTO-20261219-1640-CUSTOM-BLOCK-DERIVED-SORT
Actor: research-auto. Canonical candidate: notion-custom-blocks:reference/data-source-queries (existing source).
Source: Notion Docs, https://developers.notion.com/custom-blocks/reference/data-source-queries ; accessed 2026-12-19; author/update date not displayed.
Baseline: ee8aa91789de0b23eccb394d22bd0f94c3a98e99
State: PARTIAL; slot: null; formal rounds: 0; unique sources: 0.
## Learn
Direct official original opened, 312 extracted lines; read lines 20–224 and returned search extraction of Property support and Notes, including formula/rollup rows. These derived values are exposed as stored text, with empty string for missing values, without evaluation on read; server-side filter and sort are unavailable in this SDK. Full remaining line coverage and visual completeness not certified.
## Distill
Synthetic grant ledger with remaining amounts represented by strings "100", "9", and missing "". A client that replaces unavailable server sorting with lexical ordering puts 100 before 9; coercing missing text to zero also invents a value. For a known numeric output format, validate and parse nonempty values before local ordering, keep unknown separate, and only claim global ordering when all relevant rows are available. Prefer existing fields and native views if they meet the task; no redundant numeric database. Do not assume arbitrary localized/currency/formula strings are parseable or that stored values are current. This is a SDK-specific capability boundary, not a claim about REST or native Notion sorting.
## Compare
Read nine historical files in full: AUTO-116, 138, 139, 140, 165; formula-replay-binding, status-rollup-localized-group, formula-same-request-relation, custom-block-query-clamp. Also checked latest SDK event texts (5 files) for same candidate. AUTO-139 already covers empty/zero and formula types; AUTO-165 covers sorting completeness; AUTO-138 describes native numeric rollup sorting. Do not claim those general principles as novel. Candidate distinction is SDK stored-text representation combined with unavailable server sorting, producing lexical numeric inversion. Global semantic dedup and independent acceptance pending.
## Offline example
Executed synthetic JS: lexical ascending A,B; numeric ascending after excluding empty B,A; Number("")=0. Expected A,B vs B,A and zero coercion; PASS for illustrative logic only, not native SDK validation.
## Next
Independent review of overlap with historical numeric sorting and missing-value studies; finish original coverage and verify format contract before any implementation. No Notion/TEST, deployment, permission, personal data or cost changes.
