# Sub-item duplication — lifecycle boundary
Trace: AUTO-20261224-0140-SUBITEM-COPY-LIFECYCLE
Canonical candidate: notion-help:tasks-and-dependencies
Source: https://www.notion.com/help/tasks-and-dependencies
Publisher: Notion; accessed 2026-12-24; update date not displayed.
Baseline: e150aac077c9af99446bd347e487242f3b865807
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Read returned official substantive text covering enablement, display/filter, move/copy/delete, nesting settings, restricted pages and dependency date shifting. Visual assets (intro image and settings icons) not inspected. No native execution.
## Distill
The official move/copy/delete section specifies that copying a parent creates new pages for its children, and deleting a parent also deletes children. This is a lifecycle coupling, not merely a display choice.
Synthetic counterexample: a grant parent has two historical expense children with amounts 300 and 700. Copying the parent for a new period creates two additional child pages. If a report counts all expense rows and copied values remain unchanged, its sum becomes 2000 instead of 1000. The amount retention and report inclusion are explicit assumptions, not verified native behavior. A blank reusable checklist is a positive case for copying a tree; historical transactions are not. Deleting a parent is likewise unsuitable as routine cleanup if children must survive.
Minimal design: distinguish reusable task definitions from completed transactions. Use a blank template for repeated work; when independent retention is required, consider separate source databases linked by Relation rather than native sub-items. Do not assume ordinary relations guarantee retention without testing. No additional database if the children truly share the parent's lifecycle.
## Compare
Read full auto-20261219-0144-subitem-move-integrity.md: same canonical source, prior counterexample concerns move membership and hierarchy, not copying historical financial records. No new source or slot claimed. Latest tree filename scan for sub-items, dependencies, hierarchy and duplication; other related historical contents not exhaustively compared. Previous two run reports proposed deletion and duplication; this event persists that unfinished candidate rather than claiming a new discovery relative to those reports. Global semantic dedup and independent acceptance pending.
## Next
Independent reviewer compare historical duplication/template and retention studies, inspect visual assets, verify assumptions separately from official claims. Reject if duplicate. No Notion/TEST, deployment, permissions, private data or cost changes.
