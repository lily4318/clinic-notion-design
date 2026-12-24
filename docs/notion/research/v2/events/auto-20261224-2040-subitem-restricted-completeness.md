# Restricted sub-items — structural versus operational completeness
Trace: AUTO-20261224-2040-SUBITEM-RESTRICTED-COMPLETENESS
Canonical candidate: notion-help:tasks-and-dependencies
Source: https://www.notion.com/help/tasks-and-dependencies
Publisher: Notion; accessed 2026-12-24; update date not displayed.
Baseline: 2e84b1d5c8512fb4fdab0b886503887205c65736
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened original and read substantive lines 84–220: enablement, display/filter, move/copy/delete, nesting, restricted pages and dependency date shifting. Intro image and settings icons not visually inspected. Lines 182–184 explicitly distinguish retained nested structure from access to all pages. No claim about exact restricted row rendering, counts, or formula behavior.

## Distill
Complete the previous unfinished candidate. A retained tree is not evidence that the viewer can verify every task's status. Synthetic grant review: three required tasks, two accessible and complete, one inaccessible with unknown status. Two possible underlying states (third complete versus incomplete) yield identical accessible completion evidence. A visible-only completion rule returns complete in both cases and is wrong in the second. A conservative evidence rule returns UNKNOWN when any required status is unavailable, COMPLETE when all required statuses are known complete, and INCOMPLETE when any known required task is incomplete. This is a proposed business rule, not Notion's native rollup semantics.
Minimal design: retain the same task database and linked views. If an authoritative completion status is already maintained by the responsible reviewer, use it within authorized access rather than duplicate child records or infer hidden data. If unavailable, leave the decision unverified; do not expose restricted statuses or change permissions. The rule applies to a known required set, not optional tasks or a mere visual progress indicator.

## Compare
Read full auto-20261219-0144-subitem-move-integrity.md, auto-20261224-0140-subitem-copy-lifecycle.md, auto-20261224-0945-subitem-filter-layout-boundary.md and auto-20261224-1541-dependency-date-buffer.md. They cover migration, copy/delete, layout filtering and date constraints respectively. This candidate concerns epistemic completeness under access restrictions, not missing rows after migration or layout capability. All four same-source filename matches have null slots. Latest tree filename scan for sub-items, hierarchy, dependencies and restricted pages found no matching dedicated event. Global semantic/alias coverage remains incomplete; local distinction only.
## Next
Independent review against historical permissions and completion/aggregation studies, inspect visual assets, reject if duplicate. No Notion/TEST, deployment, permissions, private data or cost changes.
