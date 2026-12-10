# Data source properties — continuation and verification capability
Trace: MANUAL-20261211-PROPERTY-OBJECT-VERIFICATION-CAPABILITY
Date: 2026-12-11. Actor: manual continuation.
Canonical candidate: notion-api:property-object (same source, not a new unique source).
Source: https://developers.notion.com/reference/property-object
Publisher: Notion; publication/update date unknown.
Baseline: a24f7aab515a4d78a2bf5e4f13348ce00ecd714e
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn — close previous text gap
Actual retrieved ranges 798–1078, 901–1513, 1099–1385, 1369–1600 (page reports 1601 lines). All previously unreviewed substantive sections 895–1595 now inspected: relation, rich text, rollup, select, status, title, unique ID, URL and verification, including their schema/value/write/property-item examples and field tables. Previous event reports reading 21–894; combined text coverage now reaches end of substantive content. This is a continuation of a previous partial event, NOT proof of one independent complete reading or a new independent R slot; visual rendering/media completeness and source version continuity not independently verified.

Evidence from official source:
- 894–901 and 1065–1074: relation endpoints and rollup references have distinct source/target scope and access constraints.
- 1147–1154 and 1225–1226: selection identities survive rename; status default is explicit, not array position.
- 1320 and 1413: title and unique ID are special system-managed types.
- 1516–1518, 1527–1537, 1560–1575: verification is created by Notion for wikis; schema creation via API is unsupported despite a schema response object; a page-value write example is separately documented.

## Distill
Candidate counterexample: a generic schema-cloning utility transforms every retrieved property type into a schema-create payload, so a wiki's verification property is submitted for creation. This operation is unsupported despite the same type being present in the schema and having a documented page-value write form. The consequence is a hypothetical invalid clone request, not an observed Notion failure or specific error code. Distinguish schema readability, schema creation and page-value write eligibility; do not infer one from another. Preserve the verification dependency as unresolved when destination wiki capability is not established; do not silently substitute another type. For existing verified wiki property, route to separate value, permission, and state checks; do not claim writes will succeed.

## Compare (actual pinned full historical records)
- 20261121 database-properties: existing counterexample about unsupported comments on computed properties and per-view visibility, not schema-clone creation of system-managed verification.
- AUTO-145 and AUTO-164 retrieve-data-source schema permissions: overlapping general distinction between readable schema and inferred permissions/completeness; specific failures concern hidden relations, ID confusion and linked sources. Not the documented verification schema-create versus page-write difference.
- Previous formula replay event: same canonical source; counterexample concerns stale name binding, not capability of schema creation. No global novelty claim. Related general operation-dependent capability principles already exist; candidate is a specific application, may be redundant under global semantic review.

## Offline narrow gate (actual execution)
```js
const gate=({operation,type,existingWikiProperty})=>type!=="verification"?"DEFER_OTHER_RULES":operation==="schema_create"?"BLOCK_UNSUPPORTED":operation==="page_write"?existingWikiProperty===true?"CHECK_VALUE_AND_ACCESS":"BLOCK_UNCONFIRMED_TARGET":"DEFER_OTHER_RULES";
```
- schema_create / verification / existingWikiProperty=true: BLOCK_UNSUPPORTED (PASS)
- schema_create / verification / existingWikiProperty=false: BLOCK_UNSUPPORTED (PASS)
- page_write / verification / existingWikiProperty=true: CHECK_VALUE_AND_ACCESS (PASS)
- page_write / verification / existingWikiProperty=false: BLOCK_UNCONFIRMED_TARGET (PASS)
- page_write / verification / existingWikiProperty=null: BLOCK_UNCONFIRMED_TARGET (PASS)
- schema_create / rich_text / existingWikiProperty=false: DEFER_OTHER_RULES (PASS)
6/6 synthetic cases matched expected narrow gate. These do not test live API, authorization or actual wiki state.

## Next
Review combined reading coverage and global semantic overlap independently; verify actual original rendering, undertake a genuinely independent full read if needed for R1. Prioritize distinct source or unresolved original evidence rather than repeat this gate. No production/TEST, permission, schedule, or deployment changes.
Input blobs: {"docs/notion/research/v2/protocol.md":"298810d83afe7eb9fbe9e3dcfdb86f26d94c3b3e","docs/notion/research/v2/events/auto-20261211-0644-formula-replay-binding.md":"f85248846029917443b86cb26716a64a1b98afcb","docs/notion/research/notion-deep-study-auto-20261121-1338-database-properties.md":"6afda0e66ae97cadd5bb3f1f1ea85bdc46b65ca4","docs/notion/research/notion-deep-study-auto-20261123-0936-retrieve-data-source-schema-permissions.md":"6ecb3e60308230849d22a467aab42d451b4646dc","docs/notion/research/notion-deep-study-auto-20261124-0436-retrieve-data-source-schema-permissions.md":"5879415dc8d9f95df3725d639789d7a7fa850a20"}
