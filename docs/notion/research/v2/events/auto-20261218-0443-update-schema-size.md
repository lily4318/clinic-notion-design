# Schema size versus request size
Trace: AUTO-20261218-0443-UPDATE-SCHEMA-SIZE
Actor: research-auto; accessed 2026-12-18.
Canonical candidate: notion-developers:reference/update-a-data-source; source https://developers.notion.com/reference/update-a-data-source ; publisher Notion; publication date not displayed; API version 2026-12-01.
Baseline: 6dd1ba39823a11c874ccb4e3ccf90a6bf693347e
State: PARTIAL; slot: null; formal rounds: 0.
## Learn
Directly opened official endpoint after search returned unrelated Create a view. Inspected returned lines 110–667 and 668–909 of 914, including examples, errors, parent changes, type conversion, schema size, access and body. Key evidence 771–773: recommended schema size 50 KB; oversized schema updates return validation_error with largest property name, ID and byte size. Long descriptions and option lists contribute. No visual/expanded schema completeness certified.
## Distill
Schema size and HTTP request payload size are separate constraints. A hypothetical grant system accumulates long descriptions and select options; a small PATCH adding one option may fail even though the request itself is below the general 500KB payload limit. Splitting the PATCH into smaller requests does not establish that the resulting schema is acceptable. Use the reported largest property to investigate unnecessary configuration; preserve required options and meaning, do not automatically delete or shorten essential content. Prefer existing fields and minimal necessary settings, not a new database solely to evade a size recommendation. 50 KB is a recommendation, not proof of an exact universal rejection threshold; server accounting and actual behavior untested. Same-request relation/formula support does not override schema validation or establish atomicity.
## Compare
Read pinned full AUTO-107, AUTO-122, AUTO-155 and manual-20261207-request-limits (general payload, field and rate limits), AUTO-164 (schema read/access), manual-20261211-property-object-verification-capability and auto-20261218-0241-formula-same-request-relation. General limits and schema capability overlap; none of these seven explicitly describe accumulated schema size versus small incremental PATCH and largest-property diagnostic. Global semantic dedup and source aliases not established; no unique source credit. Latest tree checked for target and schema-size filename collision; no formal slot assigned, not a global same-source scan.
## Next
Independently verify source and historical overlap, including schema-size references under other filenames; inspect expanded attributes and original rendering. No live or offline test claimed. No Notion/TEST, permissions, deployment or cost changes.
