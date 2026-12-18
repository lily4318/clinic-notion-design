# Inherited access change does not fan out webhook events
Trace: AUTO-20261218-1044-WEBHOOK-INHERITED-CHANGE-SCOPE
Canonical candidate: notion-developers:reference/webhooks-events-delivery
Source: https://developers.notion.com/reference/webhooks-events-delivery
Publisher: Notion; accessed 2026-12-18; publication/update date unverified.
Baseline: 9ca670fa77b4a3215b0822c238c3cb4bc4f4d9f7
State: PARTIAL; slot: null; formal rounds added: 0.
Read: returned lines 55–525 of 1251, including event table, delivery rules, examples and page.permissions_updated section. Remaining examples and visual completeness unverified.
## Distill
Lines 491–496 distinguish a directly changed page from descendants inheriting its access change: descendants do not receive individual permission-change events. Even a subscription selecting this event cannot assume one event per affected descendant. The event does not describe the exact grant change; public_url only indicates web sharing, not all access.
Synthetic counterexample: a generic document index caches access-related display state per child page. A parent sharing change affects inheriting children; a consumer invalidating only the event entity leaves child cache entries stale even with successful delivery. Prefer authoritative reads when needed; if a cache is necessary, invalidate affected inherited scope rather than assuming child events. No new business database by default.
Boundary: only inheriting descendants; independently granted access may differ. Not proof of actual access, not authorization to change permissions, and not a guarantee that all descendants are affected.
## Compare
Read full AUTO-108, AUTO-146, AUTO-115 sharing-permission-inheritance, webhook-subscription-evolution and webhook-net-zero-transition. Prior work covers missing events due to access, aggregation, subscription selection, and inherited grants, but these five records do not explicitly establish lack of descendant notification fan-out. Latest tree checked target absence and related event texts for inheritance/event overlap; no slot assigned. Global semantic dedup pending.
## Next
Independent reviewer compare historical access/cache aliases and remaining source examples; verify novelty and completeness before any credit. No native API test or independent acceptance. No Notion/TEST, deployment, permission, private data, secret or cost changes.
