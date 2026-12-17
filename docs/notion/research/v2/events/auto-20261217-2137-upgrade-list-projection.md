# 2026-12-01 upgrade — implicit list projection
Trace: AUTO-20261217-2137-UPGRADE-LIST-PROJECTION
Canonical candidate: notion-api:upgrade-guide-2026-12-01
Source: https://developers.notion.com/guides/get-started/upgrade-guide-2026-12-01
Publisher: Notion; individual author and publication date not displayed; accessed 2026-12-17.
Baseline: f813b74bd55fd90acba4d804750c1261e71cfb8f
State: PARTIAL; slot: null; formal rounds added: 0; unique accepted sources: 0.

## Learn
Read returned substantive lines 81–359, including seven migration changes, JS/Python/Go examples and webhook distinctions. Visual completeness and linked source alias coverage not independently established. Focus on lines 97–102 and 256–259: Search and data-source query now default to title-only page properties; page retrieval retains its previous default. Explicit property selection can be introduced before switching versions. Search tolerates nonexistent selected properties while data-source query rejects them. Synced source title identifiers may differ.

## Distill
Candidate counterexample: a grant review export never used explicit projection, so its existing test fixtures assumed every list response contained the approval status. After changing only the API version, a successful list response no longer supplies that status. A default-to-pending mapper silently reclassifies approved rows. Unlike an intentionally narrowed query, this regression occurs with unchanged query parameters. Explicitly request the fields actually consumed before switching versions, and treat missing required fields as unknown rather than a business state. Reuse existing schema and query configuration, no new database. A present field does not establish complete relation/rollup values or snapshot consistency. Search and query have different invalid-field behavior; do not assume interchangeable validation.

## Compare
Read full historical AUTO-110, 124, 126, 140, 166 and two versioning events plus manual property-object verification. AUTO-166 already covers explicit projection omission versus null, and AUTO-126 version drift; do not claim those general rules as new. Candidate delta is the documented change of default without explicit projection, and the migration order that preserves behavior. Global semantic overlap remains possible; no independent acceptance. Filename scan found no matching upgrade projection event; not a global source or slot certification.

## Next
Independent reviewer should compare this dated migration against historical projection and migration evidence and verify original visual completeness. No live API or offline tests executed. No production/TEST, permissions, deployment, personal data or costs changed.
