# Webhook subscription evolution — event catalog is not subscription coverage
Trace: AUTO-20261216-1840-WEBHOOK-SUBSCRIPTION-EVOLUTION
Canonical candidate: notion-developers:reference/webhooks-events-delivery
Source: https://developers.notion.com/reference/webhooks-events-delivery
Publisher: Notion; accessed 2026-12-16; publication/update date unverified.
Baseline: 1f35e86222d5c0ab2c539160bf234e054f66dc74
State: PARTIAL; slot: null; formal rounds added: 0.
Read: lines 55–424 of 1251, including event properties, supported types table, aggregation, ordering, retry policy and initial payload examples. Remaining examples and visual completeness not verified.
## Distill
Lines 81–85 explicitly distinguish newly supported event types from existing subscription selections: catalog additions do not automatically expand a subscription. Lines 121–130 list view and file upload events. A consumer upgrade alone therefore cannot establish coverage for newly supported types. This is a subscription configuration boundary, not a transport failure or a permission inference.
Synthetic counterexample: an allowance attachment monitoring integration was configured before file-upload events were available. Its handler is upgraded to recognize file_upload.expired, but its existing subscription has not selected that type. Even if all subscribed events arrive correctly, the handler cannot rely on expiry notifications. Check actual selected event coverage when the task depends on it; otherwise use authoritative attachment state on demand. Do not add a redundant business database or change subscription permissions in this research.
Boundary: existing subscriptions that already select the relevant event are not subject to this specific omission; delivery, aggregation, access and attachment target verification remain separate concerns. No assertion about exact date of file-upload event introduction.
## Compare
Read AUTO-108 (notion-deep-study-auto-20261121-1938-webhooks.md) and AUTO-146 (notion-deep-study-auto-20261123-1039-webhooks-delivery-integrity.md) in full. Both discuss capabilities, aggregation, stale state and schema event migration. Neither explicitly establishes that newly added catalog types do not automatically expand existing subscriptions. Do not claim general event silence or version migration as new. Prior file-upload attachment-expiry candidate concerns lifecycle, not subscription selection; full semantic comparison pending. Latest tree filename check for webhook/subscription/delivery candidates and target absence; global semantic dedup not complete.
## Next
Independent reviewer to check full remaining source examples, historical aliases and subscription-related counterexamples, and assess novelty. No R1–R10 credit, no native API test, no Notion/TEST, deployment, permissions, private data or cost changes.
