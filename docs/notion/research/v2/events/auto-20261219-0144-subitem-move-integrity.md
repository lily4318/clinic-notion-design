# Sub-item move integrity — hierarchy versus membership
Trace: AUTO-20261219-0144-SUBITEM-MOVE-INTEGRITY
Canonical candidate: notion-help:tasks-and-dependencies
Source: https://www.notion.com/help/tasks-and-dependencies
Publisher: Notion; accessed 2026-12-19; update date not displayed.
Baseline: 76756c60da97242e0c684026cc0175724aabc486
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Read official substantive text lines 84–220, including display/filter options, move/duplicate/delete, restricted pages and dependency settings. Images at 92 and settings icons not visually inspected; no full-media certification.
## Distill
Lines 148–157 distinguish destination hierarchy configuration from individual child edit access. A move may flatten children into parent items when destination sub-items cannot be enabled; a child lacking edit access is not moved. Thus row membership and hierarchy preservation are separate checks.
Counterexample: synthetic grant G has three child tasks. A destination lacking enabled sub-items and authority to enable them can receive editable children as top-level items, while an uneditable child remains behind. Even counting the expected rows in a different all-editable case cannot prove hierarchy preservation. Do not assume combined failure behavior beyond the individual documented conditions.
Minimal design: keep workflow stages in one original database with status and linked views when no actual migration is needed. For a necessary migration, verify expected identities and parent-child edges separately, without changing access. A conceptual acceptance rule requires both sets to match; counts alone are insufficient. Not a native test or permission-change recommendation.
## Compare
Read full AUTO-157 (docs/notion/research/notion-deep-study-auto-20261123-2136-move-page-parent-type.md) and auto-20261216-1442-move-page-missing-properties.md. They address API parent types, destination access, business relations and schema side effects, not the UI sub-item flattening and individual child non-movement distinction. API behavior must not be inferred from UI documentation. Latest tree filename scan found no directly named sub-item source/event. Global semantic and canonical alias coverage incomplete; no slot assigned.
## Next
Independent reviewer verify lines 148–157, visual completeness and semantic overlap, including historical task guides; reject if duplicate. No live Notion/TEST, deployment, access, private data or cost changes.
