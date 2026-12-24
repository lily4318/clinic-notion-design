# Webhook binary view boundary — pinned upstream tests
Trace: AUTO-20261225-0744-WEBHOOK-BINARY-VIEW
Canonical candidate: github:makenotion/notion-sdk-js:test/webhooks.test.ts (related existing src/webhooks.ts candidate; no new unique credit)
Publisher: Notion SDK maintainers; accessed 2026-12-25; release v5.33.0; publication date not independently verified.
Source: https://github.com/makenotion/notion-sdk-js/blob/f0b730fc01151ca8d0f85d9efa93deca774dad57/test/webhooks.test.ts
Companion: https://github.com/makenotion/notion-sdk-js/blob/f0b730fc01151ca8d0f85d9efa93deca774dad57/src/webhooks.ts
Baseline: ed2efb154ac653cccdf871b50b50ec37d6b2b719
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Resolved annotated tag v5.33.0 to commit f0b730fc01151ca8d0f85d9efa93deca774dad57. Read both complete returned files, all 15 test cases and implementation helpers. No visual media in these source files. Tests use Node createHmac as an independent algorithm reference, including string, binary subarray, tampering, wrong token, malformed header, uppercase digest, synthetic handshake and signing agreement. No native test execution. The synthetic handshake fixture does not establish live delivery behavior. No injected crypto-failure test in this file; prior exception counterexample remains untested.

## Distill
New candidate: binary-safe raw body means the exact view range, not the entire backing buffer. SDK bodyToBytes copies the Uint8Array view; upstream tests explicitly cover signing and verification of a subarray. Counterexample: a receiver preserves binary data but passes a view's entire backing buffer, including bytes outside the HTTP body. Even without JSON parsing, a legitimate signature may fail. For a synthetic backing array [0,255,128,65,0], the intended view is [255,128,65]; the two byte sequences differ. Preserve the view and use existing SDK helpers, not a new crypto implementation or business database. Applies to binary views with nonzero offsets or shorter lengths; not a claim that every buffer has extra bytes or that all mismatches indicate attacks. Fail closed. Source-derived counterexample, not executed SDK test.

## Compare
Actually read prior auto-20261225-0644-webhook-verifier-error-boundary and AUTO-146 at ed2efb154ac653cccdf871b50b50ec37d6b2b719. Prior work covers raw JSON reserialization and false versus exception; neither describes backing-buffer/view range mismatch. This is a locally distinct mechanism, not a claim of global novelty. Latest related filename check: notion-deep-study-auto-20261121-1938-webhooks.md, notion-deep-study-auto-20261123-1039-webhooks-delivery-integrity.md, auto-20261216-1840-webhook-subscription-evolution.md, auto-20261218-0840-webhook-token-lifecycle.md, auto-20261218-0940-webhook-net-zero-transition.md, auto-20261218-1044-webhook-inherited-change-scope.md, auto-20261225-0644-webhook-verifier-error-boundary.md. Global semantic dedup and independent acceptance pending.

## Next
Independent review of pinned source and historical aliases; verify binary-view counterexample and crypto exception separately using isolated synthetic tests if authorized. No formal credit. GitHub research only; no Notion/TEST, deployment, permissions, private data, secrets or costs changed.
