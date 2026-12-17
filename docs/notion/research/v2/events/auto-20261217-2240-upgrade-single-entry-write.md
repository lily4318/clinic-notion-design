# 2026-12-01 upgrade — single-entry create/write contract
Trace: AUTO-20261217-2240-UPGRADE-SINGLE-ENTRY-WRITE
Canonical candidate: notion-api:upgrade-guide-2026-12-01 (existing source)
Source: https://developers.notion.com/guides/get-started/upgrade-guide-2026-12-01
Publisher: Notion; individual author/publication date not displayed; accessed 2026-12-17.
Baseline: 420b6762d4dd82f1f6af23fc7d78b8fb24b9f359
State: PARTIAL; slot: null; formal rounds added: 0; unique accepted sources: 0.

## Learn
Independently opened and read returned substantive lines 81–359, seven migration changes, JS/Python/Go examples, markdown and webhook sections. Focus lines 333–335: the new version rejects over-limit people/files writes on creation and update with validation_error and no page change. Older versions already reject updates adding entries past the limit, but some other writes can succeed with excess entries hidden in the UI. Relation limits already enforce rejection across versions. Visual completeness not established.

## Distill
Candidate counterexample: a grant application importer creates a page with two reviewers in a one-person field. On an older version the create can succeed while the UI shows only one; on the new version the same request fails, so a migration that tests only update operations misses the regression. Do not silently truncate the input or assume the visible first entry was the intended reviewer. Validate against actual property configuration before create and update; return ambiguous assignments for resolution, reuse the existing field, and do not add a second reviewer field merely to bypass a limit. This applies to properties configured for one entry, not all people/files properties; relation behavior differs. A successful historical write is not proof of cardinality or visibility. Existing over-limit records and group expansion require separate evidence; no claim that upgrading repairs them.

## Compare
Read full AUTO-110,119,126,141,162 and prior event auto-20261217-2137-upgrade-list-projection.md. AUTO-119 discusses visibility and schema count; AUTO-110/126/141/162 discuss incomplete property reads; prior upgrade event focuses on read projection. The candidate delta is asymmetric create/update enforcement and hidden excess entries in the older write contract, not generic missing-field handling. Filename check of latest events found prior upgrade projection only; global semantic and alias dedup incomplete, no independent acceptance.

## Next
Independent reviewer should check older create/update contracts and related schema/cardinality history; verify whether this is a distinct counterexample for a future eligible slot. No offline or live API tests performed. No Notion/TEST, deployment, permissions, personal data or cost changes.
