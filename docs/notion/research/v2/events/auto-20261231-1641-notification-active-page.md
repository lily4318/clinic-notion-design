# Notification delivery suppression while viewing the triggering page
Trace: AUTO-20261231-1641-NOTIFICATION-ACTIVE-PAGE
Canonical candidate: notion-help:notification-settings
Source: https://www.notion.com/help/notification-settings
Publisher: Notion Help; accessed 2026-12-31; update date not displayed.
Baseline: ae4d8e2c0cecad7fee025449383c8cef49be12db
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, substantive extracted text lines 84–178: triggers, timing, settings, Teams connection/disconnection, FAQs. Images at 120,122,139,142 not inspected. Line 124 explicitly excludes notifications when actively viewing the triggering page, including mentions and reminders. Lines 115–117 and 168–171 distinguish email/push behavior from app activity and the always-email setting; precedence between that setting and same-page suppression is not established. Line 178 distinguishes filtering from stopping delivery.

## Distill
Synthetic candidate counterexample: an administrator and reviewer simultaneously view a shared approval record. The administrator mentions the reviewer when a correction is required, then assumes absence of an inbox notification proves no request was issued. The documented same-page exception defeats that inference. Conversely a sent mention is not evidence of acknowledgment. For actual mandatory review, retain the existing review status and responsible person as durable work state; use mentions as convenience signals, not delivery receipts. Do not add a notification database merely for this case. This does not establish behavior for background tabs, multiple devices, API mentions, Teams or always-email override; no live test.

## Compare
Latest tree filename scan for notification/mention/collaboration: docs/notion/research/v2/events/auto-20261217-1344-rich-text-mention-identity.md; docs/notion/research/v2/events/auto-20261218-2140-button-notification-fanout.md. Read matching files in this batch. Prior button fanout concerns recipient count, not active-page suppression; rich-text mention identity concerns representation, not proof of delivery. Previous conversation already identified same-page suppression as a candidate, not a saved validated round. Filename scan cannot establish global novelty or canonical aliases; no slot assigned.

## Next
Independent review of source images, same-page exception and historical aliases; distinguish delivery from acknowledgment and verify whether always-email overrides suppression. No self-validation, no formal credit. No Notion/TEST, deployment, permission, personal data or cost changes.
