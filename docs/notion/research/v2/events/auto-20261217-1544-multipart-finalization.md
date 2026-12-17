# Multipart upload — transmission is not finalization
Trace: AUTO-20261217-1544-MULTIPART-FINALIZATION
Canonical candidate: notion-api:complete-file-upload
Source: https://developers.notion.com/reference/complete-file-upload
Publisher: Notion; accessed 2026-12-17; publication/update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: 5ac74a730cf670f1660e79f30b2726f06b124592
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened original directly; read extracted lines 103–765, including repeated SDK/language examples, response/error examples, endpoint description, version and response fields. Lines 346–368 specify a separate finalization operation for multi_part after successful transmission of all parts. Lines 499–525 illustrate part counters and status; lines 699–764 describe status and optional nested fields. Collapsed child attributes and visual completeness not verified.

## Distill
Candidate counterexample: a reimbursement attachment worker sends every chunk and then waits for uploaded status without ever invoking multipart completion. The worker can stall despite successful transmission; a generic readiness gate alone cannot advance the workflow. Explicitly model the finalization operation for multipart mode, after successful transmission, then inspect returned/current status before attachment. Do not treat equal counters alone as proof of successful transmission or attachment; the proposed gate assumes reliable per-part success evidence. No guarantee about retry idempotency, exact error codes, or single-part completion behavior beyond this endpoint's stated multipart scope. Use existing job state, not a new business database.

## Compare
Read full auto-20261216-1940-list-file-uploads-connection-scope.md, auto-20261216-1743-file-upload-attachment-expiry.md, auto-20261211-0040-file-upload-state.md, and auto-20261210-0840-file-object.md at 5ac74a730cf670f1660e79f30b2726f06b124592. These address enumeration scope, expiry before attachment, readiness gate, and temporary retrieval URLs. The candidate focuses on a missing explicit transition causing stalled readiness, not simply premature attachment. Latest tree checked for direct filename collisions; historical aliases and global semantic dedup remain pending.

## Offline synthetic gate
[
  {
    "m": "multi_part",
    "s": 2,
    "t": 3,
    "st": "pending",
    "expected": "WAIT",
    "actual": "WAIT"
  },
  {
    "m": "multi_part",
    "s": 3,
    "t": 3,
    "st": "pending",
    "expected": "FINALIZE_CANDIDATE",
    "actual": "FINALIZE_CANDIDATE"
  },
  {
    "m": "multi_part",
    "s": 3,
    "t": 3,
    "st": "uploaded",
    "expected": "ALREADY_UPLOADED",
    "actual": "ALREADY_UPLOADED"
  },
  {
    "m": "single_part",
    "s": 1,
    "t": 1,
    "st": "pending",
    "expected": "NOT_APPLICABLE",
    "actual": "NOT_APPLICABLE"
  },
  {
    "m": "multi_part",
    "s": 3,
    "t": 3,
    "st": "expired",
    "expected": "STOP",
    "actual": "STOP"
  }
]
5/5 matched. This tests proposed branching only; not native API behavior.

## Next
Independent reviewer should inspect multipart guide and historical aliases, verify nested schema and visual completeness, and assess novelty before any slot assignment. No unique source claimed. Research only; no Notion/TEST, deployment, permissions, personal data, secrets, costs or schedule changes.
