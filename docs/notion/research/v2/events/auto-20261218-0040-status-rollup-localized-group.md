# Status group filters — localized stored names in rollups
Trace: AUTO-20261218-0040-STATUS-ROLLUP-LOCALIZED-GROUP
Canonical candidate: notion-api:filter-data-source-entries (existing AUTO-125)
Source: https://developers.notion.com/reference/filter-data-source-entries
Publisher: Notion; author/publication date not displayed; accessed 2026-12-18.
Baseline: af30fb40489e04a0f85d638a2f824284336c26bf
State: PARTIAL; slot: null; formal rounds added: 0; unique accepted sources: 0.

## Learn
Direct original text read across two overlapping windows, substantive lines 113–792 (line numbering shifts by one between retrievals). Includes filter types, date, people, rollup, status, timestamp, verification, ID and compound conditions. Compound filter illustration at line 709 not inspected visually; collapsed examples not independently expanded. Focus lines 607–615 in second retrieval: with 2026-12-01 or older version plus beta header, direct status group filters accept stored translated and English group names, whereas rollup filters require the stored name. Rollup option equality also lacks direct target-schema validation; an unknown option name matches nothing rather than producing an error. Saved view group filters may be represented by group operators and nested conditions.

## Distill
Synthetic counterexample: a grant review queue uses an English group label in a direct query on a legacy localized status schema and obtains the expected cases. A summary query over related applications reuses the same English label inside a rollup; the documented stored-name requirement is not satisfied. Direct-query success is therefore insufficient evidence of rollup-filter equivalence. Resolve the actual target status schema and use its stored group label for the rollup. Keep existing relation and status fields; no duplicate translation database. If target schema cannot be resolved, report unknown rather than zero eligible applications. Do not assert the exact error or empty-result behavior for an unknown GROUP label: the explicit unknown-name statement concerns option equality. This is a proposed integration safeguard, not a verified workspace defect.

## Compare
Read full AUTO-125 filter-data-source-entries, AUTO-138 relations-rollups-full-section-audit and auto-20261217-2341-upgrade-status-group. AUTO-125 covers typed filters, any/every/none, dates and identity; AUTO-138 covers aggregation and relation design; previous upgrade event covers option/group collisions and beta migration. None of these three describes the localized stored-name asymmetry between direct and rollup filters. Latest tree filename check found no same-target event. Global semantic/alias and slot coverage not established; no slot claimed.

## Next
Independent reviewer should inspect compound filter image and collapsed examples, verify stored-name rule against target schema docs and compare historical aliases. No offline or live API tests executed. No Notion/TEST, deployment, permission, personal data or cost changes.
