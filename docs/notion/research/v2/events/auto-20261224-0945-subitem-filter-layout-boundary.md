# Sub-item filtering — layout capability boundary
Trace: AUTO-20261224-0945-SUBITEM-FILTER-LAYOUT-BOUNDARY
Canonical candidate: notion-help:tasks-and-dependencies
Source: https://www.notion.com/help/tasks-and-dependencies
Publisher: Notion; accessed 2026-12-24; update date not displayed.
Baseline: cf097883b93ae6c18b6720c1f9172444dd5c2302
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, read substantive text lines 84–220: enablement, display and filtering, move/copy/delete, nesting, restricted pages and dependency shifting. Intro image and settings icons not visually inspected; no native execution.

## Distill
Lines 122–147 distinguish visual flattening from filter inclusion. Table/list/timeline support child-only inclusion; board/calendar/gallery documentation lists only parent-only filter option. Do not infer equivalent child filtering merely from availability of flattened display.
Synthetic counterexample: a grant parent is complete but a child reimbursement task is pending. A pending-only board cannot be assumed to offer the same child-only inclusion configuration as a pending-only table. A dashboard designer who changes layout for aesthetics may lose the intended child-task review capability. Exact row rendering under combined settings remains untested; this is a capability mismatch, not a claim that all children are always hidden.
Minimal design: retain one source database and use a linked table/list for child-only review before considering a separate task database or duplicated status. If a board is mandatory, test actual inclusion and workflow needs before adding schema. A view is not a security boundary.

## Compare
Read full auto-20261219-0144-subitem-move-integrity.md and auto-20261224-0140-subitem-copy-lifecycle.md: same canonical source; earlier counterexamples concern migration hierarchy/membership and copy/delete lifecycle respectively, not filter inclusion by layout. Latest filename scan for sub-items, tasks-and-dependencies and filter-layout; no same named candidate found. Global semantic coverage incomplete, no slot assigned, no new source claimed.

## Next
Independent reviewer compare historical view/filter studies and verify visual assets; reject if duplicate. Verify exact combined filter/display behavior only if separately authorized for native testing. No Notion/TEST, deployment, permissions, private data or cost changes.
