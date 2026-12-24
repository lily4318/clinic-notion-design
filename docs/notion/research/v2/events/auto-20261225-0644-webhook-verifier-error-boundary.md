# Webhook verifier false versus exception boundary
Trace: AUTO-20261225-0644-WEBHOOK-VERIFIER-ERROR
Canonical candidate: github:makenotion/notion-sdk-js:src/webhooks.ts
Source: https://github.com/makenotion/notion-sdk-js/blob/main/src/webhooks.ts
Publisher: Notion SDK maintainers; accessed 2026-12-25; source commit and publication date not verified.
Baseline: 03fd4b55e693b007ca928f676d7ba58df00e3ec0
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn and distill
Read entire returned TypeScript module, from introductory comment through hexToBytes, via GitHub contents retrieval. verifyWebhookSignature explicitly returns false for absent/non-string signature, wrong prefix, incorrect digest length or nonhex characters. It then awaits importHmacKey and returns crypto.subtle.verify; crypto errors may throw. bodyToBytes handles text encoding and copies binary input. signWebhookPayload is a separate offline test helper. README corroborates raw-body requirement and async Web Crypto dependency. No source execution; source revision not pinned and associated tests not read.
New candidate counterexample: a receiver classifies every verification exception as invalid sender signature. A correctly signed event can instead encounter unavailable Web Crypto or a key import failure; the verifier cannot establish authenticity in that case. Conversely malformed headers return false before crypto access, so a negative-header smoke test can pass even when the runtime cannot verify any legitimate event. Distinguish verified, rejected and verification unavailable in existing handler diagnostics; fail closed in both nonverified states, never process unverified events. No extra business database needed. Test with synthetic inputs and injected crypto failure before any implementation. This is source-derived reasoning, not native execution or evidence of actual clinic defects.
Boundary: applies to this JS implementation; not a claim about other SDKs, delivery retries, or HTTP response policy. A false result alone does not identify a malicious sender.

## Compare
Read AUTO-108, AUTO-146 and auto-20261218-0840-webhook-token-lifecycle in full at 03fd4b55e693b007ca928f676d7ba58df00e3ec0. Raw-body reserialization false negatives, missing verification, and stale subscription token are already covered and are not new. Early malformed-header return masking unavailable crypto and distinction between false and exception are locally distinct. Latest tree checked for relevant filenames and target absence; no slot assigned. Global semantic dedup and independent acceptance pending.

## Next
Pin upstream revision and independently review associated tests and historical aliases; validate positive and negative cases offline if authorized. No formal credit. GitHub research only; no Notion/TEST, deployment, permissions, private data, secrets or costs changed.
