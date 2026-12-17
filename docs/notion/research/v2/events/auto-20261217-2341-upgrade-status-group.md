# 2026-12-01 upgrade — status option versus group
Trace: AUTO-20261217-2341-UPGRADE-STATUS-GROUP
Canonical candidate: notion-api:upgrade-guide-2026-12-01 (existing source)
Source: https://developers.notion.com/guides/get-started/upgrade-guide-2026-12-01
Publisher: Notion; author/publication date not displayed; accessed 2026-12-17.
Baseline: dcb1ce220d6f1dbff54e6745d1e5da13da46dc1c
State: PARTIAL; slot: null; formal rounds added: 0; unique accepted sources: 0.

## Learn
Fresh direct original reading, substantive lines 81–359, seven changes, three language examples, webhook section. Focus 260–271: older status equality can fall back to a group when no option matches; new version requires explicit group operator. An option sharing the group name takes precedence under either version. On older version migrate filters and beta header together; enabling header alone breaks fallback-dependent filters. Visual completeness not independently established.

## Distill
Candidate counterexample: a grant review queue uses equality with a group label, intending to include all review stages. A same-named option can cause only that option to match even before migration; alternatively a group-only name becomes a validation error after migration. A migration that merely retries or changes the version cannot recover the intended set. Inspect existing status schema and intended group/option semantics, explicitly choose group_equals for group intent, and migrate all dependent filters together with the beta header on the older version. Reuse existing status field, no additional classification database. Do not mechanically convert every equality filter; option-specific queries must remain option-specific. A successful query does not prove completeness or access control. No actual workspace defect claimed.

## Compare
Read full AUTO-125 filter-data-source-entries and AUTO-133 view-filter-personal-vs-shared, prior upgrade list projection and single-entry write events. AUTO-125 covers filter type, error versus empty and relation/rollup/date semantics, AUTO-133 covers shared/personal view scope. Neither describes the dated status group fallback or option-name collision. Prior upgrade events cover other contracts. Filename scan of latest tree found two earlier upgrade events, no status-group event. Global semantic/alias dedup incomplete; no slot assigned or independent acceptance.

## Next
Independent review against current status group beta guide and historical view/query contracts, including option/group collision and header migration. No offline or live API tests executed. No Notion/TEST, deployment, permissions, personal data or cost changes.
