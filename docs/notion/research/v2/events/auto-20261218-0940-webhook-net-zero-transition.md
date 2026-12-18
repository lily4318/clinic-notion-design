# Webhook net-zero transition is not an audit trail
Trace: AUTO-20261218-0940-WEBHOOK-NET-ZERO-TRANSITION
Canonical candidate: notion-developers:reference/webhooks-events-delivery
Source: https://developers.notion.com/reference/webhooks-events-delivery
Publisher: Notion; accessed 2026-12-18; publication/update date unverified.
Baseline: 935ffdad6e4630a7d847f62cfa6ae1ec2e324faf
State: PARTIAL; slot: null; formal rounds added: 0.
Read: lines 55–424 of 1251 returned by live source, including event fields, supported types, aggregation, ordering, retries and initial payloads. Remaining examples and visual completeness pending.
## Distill
Line 131 specifically permits a rapid delete/restore pair to produce only the final notification or no notification when the entity returns to its starting state. Lines 135–140 distinguish aggregation from ordering and current-state retrieval. This is stronger than merely combining several edits into one notification: a transition can be invisible even to a correctly subscribed consumer.
Synthetic counterexample: an allowance record is briefly trashed and restored; a compliance report infers that it was never trashed because the webhook log contains no deletion and a later authoritative read finds the record active. Both observations are compatible with a transient deletion. For a current-state dashboard use the existing authoritative record; for a requirement to prove every historical transition, do not claim webhook completeness and evaluate a separately verified audit mechanism only if required. No new business database by default.
Boundary: conditional on rapid reversal and aggregation; not a claim that every delete/restore pair disappears, that a particular audit product captures it, or that current-state reconciliation is useless.
## Compare
Read in full AUTO-108, AUTO-146, auto-20261216-1840-webhook-subscription-evolution and auto-20261218-0840-webhook-token-lifecycle at baseline 935ffdad6e4630a7d847f62cfa6ae1ec2e324faf. AUTO-108 and AUTO-146 already cover coalesced edits, missed intermediate transitions, stale state and access gaps; do not claim these general concepts as novel. The explicit zero-notification reversal plus inability of a later current-state read to distinguish never-deleted from deleted/restored is a narrower candidate, not established global novelty. Subscription selection and token mismatch are separate mechanisms. Latest tree checked for related names and target absence; no formal slot claimed.
## Next
Independent reviewer should compare against historical audit/transition aliases and decide whether this narrower case is genuinely distinct from AUTO-108's intermediate-transition hypothesis; reject novelty if not. Complete remaining source examples and visual review. No native API test, no global semantic dedup or independent acceptance. No Notion/TEST, deployment, permission, private data, secret or cost changes.
