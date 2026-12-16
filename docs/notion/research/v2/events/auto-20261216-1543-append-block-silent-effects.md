# Append block children — silent notification boundary
Trace: AUTO-20261216-1543-APPEND-SILENT
Canonical candidate: notion-developers/reference/patch-block-children (existing AUTO-118 and AUTO-150)
Source: https://developers.notion.com/reference/patch-block-children
Publisher: Notion; accessed 2026-12-16; update date not displayed; API version 2026-12-01.
Baseline: 265373f5de857365ea84753c9e949c14e9157947
State: PARTIAL; slot: null; formal rounds added: 0.

## Evidence and learning
Read extracted lines 0–1137 across two opens, including repeated SDK examples, errors, position table and notification section (866–877, 1004–1009). Collapsed child schemas and visual completeness not verified. No live API calls.
The notification mode controls direct page-change alerts, mentions and additions to Person properties, but does not suppress database automation actions, scheduled reminders, webhook delivery or change history. Default mode or omission uses ordinary notification behavior. This is not a dry-run or a transaction isolation option.

## Candidate counterexample and boundary
A synthetic grant-management maintenance job appends a corrected instruction with an @mention and a reminder, using silent mode to avoid disturbing staff. Direct mention alerts are suppressed, yet the reminder can still fire and a subscribed integration can receive the change. A downstream notification action, if triggered by a database change, is not suppressed by this setting either. Thus silent is not a guarantee of no external effects. Do not infer that every append triggers every listed effect: actual subscriptions, reminder configuration and automation trigger conditions matter. For a truly no-side-effect preview, construct the proposed change offline rather than writing to Notion. No extra business database or redundant notification flag is necessary.

## Comparison
Read current versions of docs/notion/research/notion-deep-study-auto-20261121-1938-webhooks.md; docs/notion/research/notion-deep-study-auto-20261122-0542-append-block-children.md; docs/notion/research/notion-deep-study-auto-20261123-1039-webhooks-delivery-integrity.md; docs/notion/research/notion-deep-study-auto-20261123-1445-append-block-children.md. AUTO-118 and AUTO-150 already cover append positioning, retries, pagination and duplicate writes; these are not new claims. Local comparison targets the distinction between direct notifications and downstream effects; no exact notification-mode match found in these documents. Global semantic dedup, visual completeness and independent acceptance remain pending. No new source count or R1–R10 slot claimed.

## Next
Independent reviewer should compare other page-write endpoints and historical automation/reminder research for equivalent counterexamples, then verify completeness. Continue other readable gaps without waiting for cache maintenance. GitHub research only; no Notion writes, deployment, permissions or costs.
