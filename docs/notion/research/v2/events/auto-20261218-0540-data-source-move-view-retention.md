# Data source relocation — retained views are not proof of original ownership
Trace: AUTO-20261218-0540-DATA-SOURCE-MOVE-VIEW-RETENTION
Actor: research-auto; accessed 2026-12-18.
Canonical candidate: notion-developers:reference/update-a-data-source
Source: https://developers.notion.com/reference/update-a-data-source
Publisher: Notion; publication date not displayed; example API version 2026-12-01.
Baseline: 84f9e1dc8a11a1b77fb31095ace02fa614033388
State: PARTIAL; slot: null; formal rounds: 0; new unique sources: 0.

## Learn
Opened official endpoint, read returned lines 110–796 of 914 including request and response examples, parent changes, conversion, schema size and access. Key evidence lines 762–764: relocating a data source via parent.database_id leaves the original database's views as linked views and creates a table view at the destination. Remaining parameter tail and expanded/visual content not verified.

## Distill
A source relocation can preserve the old viewing surface while changing the source's actual parent. Synthetic counterexample: after consolidating grant records under Backend, an inventory checks that the old daily view still displays records and incorrectly concludes the relocation failed, then proposes a duplicate source. Conversely, a newly visible destination table is not proof that the original daily view has disappeared. Verify the data source identity and parent independently of view presence; retain the existing daily view if it serves the task. No additional business database or fields needed. The documented view transition does not guarantee preservation of every filter, permission, layout or downstream integration, and does not authorize a move.

## Compare
Read six pinned files: AUTO-157 move-page-parent-type; auto-20261211-1338-parent-scope-ambiguity; auto-20261214-0242-parent-create-asymmetry; auto-20261216-1340-trash-page-restore-parent-boundary; auto-20261216-1442-move-page-missing-properties; auto-20261218-0443-update-schema-size. Earlier page-move work covers possible disappearance from views and schema expansion, not the documented source-move conversion of original views into linked views. Parent ambiguity overlaps generally; schema-size event is same source but different mechanism. Local filename comparison only, global semantic/alias coverage incomplete. No formal slot assigned.

## Next
Independent reviewer compare historical database/view migration sources and verify original rendering and remaining parameters; no native or offline test claimed. No Notion/TEST, permissions, deployment, personal data or cost changes.
