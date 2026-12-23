# Retention policy shortening — retroactive stage transition
Trace: AUTO-20261224-0640-RETENTION-RETROACTIVE
Canonical candidate: notion-help:custom-data-retention-settings
Source: https://www.notion.com/help/custom-data-retention-settings
Publisher: Notion; individual author and publication/update date not displayed; accessed 2026-12-24.
Baseline: 802196e2aa4b27a4e7a39cbdc3b39310a6b678bb
State: PARTIAL; slot: null; formal rounds: 0; unique sources recognized: 0.

## Learn
Opened canonical original, read substantive lines 84–188 of 276, including both tables, Trash and Deleted retention, inactive AI chats, content search, restore and permanent deletion. No substantive images/video identified in extraction; visual completeness not independently certified. Linked documents not counted.

## Distill
Lines 117–124 and 138–145: shortening Enterprise retention can immediately advance already-aged content to the next lifecycle stage; it is not a fresh countdown from the policy change. Trash and Deleted have distinct recovery actors and settings. AI chats bypass Trash and are not restorable (table, lines 94–98); inactive chat deletion begins the day after saving its policy (lines 148–164), a different timing rule.
Synthetic counterexample: a nonclinical grant administration archive contains a discarded draft already in Trash for 20 days. A hypothetical Enterprise policy reduction from 30 to 7 days can immediately remove the ordinary user's Trash recovery route, rather than leaving seven more days. If the item is already in Deleted for 20 days, reducing that stage to 7 days may instead permanently remove it. Do not infer a guaranteed 60-day user recovery window. No claim about exact boundary equality or clock precision. No live policy changes.
Minimum sufficient design: for records that must remain accessible after closure, use an existing business status and filtered view when sufficient, rather than Trash as an archive. Retention is not a business-record preservation guarantee; no new database or field if status already suffices. This does not establish statutory retention requirements or authorize changing settings.

## Compare
Read historical AUTO-158 delete-block-trash-semantics, auto-20261216-1340-trash-page-restore-parent-boundary and auto-20261218-0540-data-source-move-view-retention in full. AUTO-158 already distinguishes Trash from permanent deletion and warns about retention obligations; the December 16 event addresses API recovery eligibility by parent context; December 18 concerns view persistence after relocation. Do not claim those generic distinctions as new. Candidate delta is policy shortening acting on elapsed stage age and changing recovery availability without another per-item delete action. Latest filename-targeted event check covered: docs/notion/research/v2/events/auto-20261216-1340-trash-page-restore-parent-boundary.md; docs/notion/research/v2/events/auto-20261218-0540-data-source-move-view-retention.md; docs/notion/research/v2/events/auto-20261220-0439-delete-dashboard-widget-cascade.md; docs/notion/research/v2/events/auto-20261222-0444-custom-block-init-original-recovery.md. No matching canonical URL in those events; global semantic and alias dedup incomplete. This completes the previous unsaved candidate, not an additional independent reading slot.

## Next
Independent review of source completeness, historical aliases and counterexample novelty; assign no slot until all criteria met. Research only; no Notion/TEST, deployment, permissions, personal data or cost changes.
