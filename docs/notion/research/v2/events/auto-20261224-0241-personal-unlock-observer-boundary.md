# Personal unlock — observer boundary
Trace: AUTO-20261224-0241-PERSONAL-UNLOCK
Canonical candidate: notion-help:collaborate-within-a-workspace
Source: https://www.notion.com/en-gb/help/collaborate-within-a-workspace
Publisher: Notion; accessed 2026-12-24; publication/update date not displayed.
Baseline: e7e08fe00c69be244a668e47c8cb7713cbb7d288
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened original article, read substantive text lines 84–164 including concurrent editing, page lock, database lock, personal/global unlock, FAQ. Images not visually verified; no substantive video shown in extraction. The personal unlock option explicitly preserves the lock for other users while permitting the current user to make changes. Global unlock is a separate option. Concurrent editing is not an exclusive checkout.

## Distill
New candidate counterexample: two authorized maintainers inspect a locked grant database. A uses personal unlock; B still sees a locked database. B's screenshot cannot prove A cannot change structure. This differs from globally toggling a lock: observers can simultaneously experience different lock states. Do not use a second user's lock screenshot as evidence of immutable schema. For accidental-edit prevention retain existing lock; for an actual authorization requirement assess permissions separately, without adding redundant business tables or changing access in this research.
Synthetic inference, not native test. Applies to documented personal unlock for eligible editors; does not establish that unauthorized viewers can edit, nor that API behavior matches UI.

## Compare
Read historical docs/notion/research/notion-deep-study-auto-20261123-0038-database-lock-permissions.md (AUTO-136). It already covers reversible lock, role differences, linked views and lock versus permission; do not claim these as new. It does not explicitly describe simultaneous personal-unlock observer divergence. Latest tree filename scan found no separate unlock/collaboration event; this is not global semantic dedup. No slot assigned, no independent acceptance.

## Next
Independent reviewer verify screenshots and personal unlock scope, compare remaining historical sources for equivalent observer-state counterexample. No Notion/TEST, deployment, permission, personal data or cost changes.
