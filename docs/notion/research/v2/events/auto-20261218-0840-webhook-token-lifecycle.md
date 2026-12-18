# Webhook verification token lifecycle
Trace: AUTO-20261218-0840-WEBHOOK-TOKEN-LIFECYCLE
Canonical candidate: notion-developers:reference/webhooks
Source: https://developers.notion.com/reference/webhooks
Publisher: Notion; accessed 2026-12-18; publication/update date unverified.
Baseline: 1d0baa51cf58d8363a7199e87165a980808f0553
State: PARTIAL; slot: null; formal rounds added: 0.
Read: returned text lines 20–319 of 326, including setup, verification, signature examples, tests and troubleshooting. Embedded images not inspected; no live API test.
## Distill
Lines 125, 132–150 and 244 distinguish subscription activation from subsequent signature validation. Recreating a subscription requires updating the stored verification token; the SDK helper introduced in v5.23.0 accepts the original request bytes. Activation alone does not prove the consumer uses the matching verification material.
Synthetic counterexample: after an endpoint migration the replacement subscription is active and sends legitimate events, but the receiver still verifies using the previous subscription's token. Authentic notifications can be rejected despite correct raw-body handling. Check matching subscription configuration and validation outcome before diagnosing transport failure. Do not disable verification or add a business database. No actual credentials recorded or changed.
Boundary: this is a conditional failure if the verification material differs, not a guarantee of token uniqueness, rotation overlap, or delivery continuity. No claim of successful migration.
## Compare
Read AUTO-108, AUTO-146 and auto-20261216-1840-webhook-subscription-evolution in full. AUTO-108 already covers URL recreation and HMAC; AUTO-146 covers raw-body false negatives; the later event covers subscription event selection. Do not claim those as new. The specific active replacement subscription plus stale verifier configuration is a locally distinct counterexample, global novelty pending. Latest tree checked for webhook/signature/token-lifecycle filenames and target absence; no formal slot assigned, no global semantic dedup.
## Next
Independent review of source images and historical configuration lifecycle aliases; verify whether this counterexample is genuinely distinct. No formal credit, no Notion/TEST, deployment, permission, private data, secret or cost changes.
