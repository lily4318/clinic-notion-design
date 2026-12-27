# Sequential prepend batch order
Trace: AUTO-20261228-0640-APPEND-PREPEND-BATCH-ORDER
Canonical candidate: notion-developers/reference/patch-block-children (existing AUTO-118, AUTO-150)
Source: https://developers.notion.com/reference/patch-block-children
Publisher: Notion; accessed 2026-12-28; update date unknown; example API version 2026-12-01.
Baseline: e6b1e2c3eddfa823a71604a169fbe20fbd7344cd
State: PARTIAL; slot: null; formal rounds added: 0.

## Evidence
Opened original; inspected extracted lines 0–313 and 670–1137, especially 833–865: max 100 children per request, insertion at beginning/end or after a block, no moving existing blocks through this endpoint. Middle SDK examples and expanded schemas not fully read; visual completeness unverified.
## Distill
Sequential successful prepend requests can reverse batch order without concurrency or retry. Synthetic administrative manual with existing tail and desired sections A,B,C,D: prepend A,B then C,D yields C,D,A,B,old under the documented beginning insertion semantics and assumed within-batch order. For a fixed offline plan, reverse batch submission order or use a verified last-inserted sibling anchor; preserve within-batch order. Verify final order by readback, not only count. No extra business database needed. This is an inferred model, not a native API guarantee about within-batch ordering, atomicity or concurrent edits; do not use reverse submission when intermediate visibility matters or source changes.
## Compare
Read four related historical documents in full: AUTO-118 (wrong anchor, retries), AUTO-150 (concurrent after_block order), 20261216 silent effects, 20261226 template recovery append. Existing order and retry risks are not new; candidate distinction is deterministic sequential prepend batch reversal even without retry or concurrency. Latest tree related filename screening and full-text checks: docs/notion/research/notion-deep-study-auto-20261122-0542-append-block-children.md; docs/notion/research/notion-deep-study-auto-20261123-1445-append-block-children.md; docs/notion/research/v2/events/auto-20261216-1543-append-block-silent-effects.md; docs/notion/research/v2/events/auto-20261226-2041-template-recovery-append.md. No exact named candidate detected; global semantic dedup and alias audit incomplete. Null slot claims no occupancy.
## Offline test
[{"initial":["old"],"batches":[["A","B"],["C","D"]],"reverse":false,"expected":"CDABold","actual":"CDABold"},{"initial":["old"],"batches":[["A","B"],["C","D"]],"reverse":true,"expected":"ABCDold","actual":"ABCDold"},{"initial":["old"],"batches":[["A","B"]],"reverse":false,"expected":"ABold","actual":"ABold"}]
3/3 expected results. Model only; no live Notion calls.
## Next
Independent reviewer verify overlap with batch/order research and source completeness; reject if redundant. No self-acceptance. GitHub research only; no Notion/TEST, deployment, permissions, personal data or cost changes.
