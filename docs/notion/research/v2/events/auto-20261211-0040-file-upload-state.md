# File object — upload identity is not readiness
Trace: AUTO-20261211-0040-FILE-UPLOAD-STATE
Canonical candidate: notion-api:file-object (existing source)
Source: https://developers.notion.com/reference/file-object
Author: Notion documentation; update date unknown; accessed 2026-12-11.
Baseline: eb1df9e36400ea814d6b6684bfd5f9b1e3141b16
State: PARTIAL; slot: null; formal rounds: 0.

## Learning
Freshly retrieved public original, all substantive extracted text lines 21–151, four field tables and JSON examples. Sections: three file variants, hosted URL lifetime, API upload reference, external URL behavior. No substantive media appeared in extraction; visual completeness not independently verified.
Evidence: lines 98–111 distinguish creating an upload, sending content, and referencing the ID; the ID field requires status uploaded. Lines 103–105 allow reuse of uploaded IDs across pages/blocks. Lines 74–83 concern hosted URL expiration, not upload readiness.

## Distillation
Counterexample hypothesis: an asynchronous attachment worker receives an upload ID from a creation step and treats ID existence as proof that the upload is ready. It can attempt attachment before content upload completes. A readiness gate requires observed uploaded status for the same ID before allowing the attachment step. This is a necessary condition, not sufficient proof of permission, target compatibility, validity or API success. Unknown state fails closed. No assertion about specific error codes or retry timing.

## Comparison
Read pinned existing file-object event, local novelty review and emoji target-write event in full. Prior file-object hypothesis concerns expired retrieval URL, not premature attachment. Prior emoji target-write event explicitly defers upload status checks and concerns target/type compatibility. The new hypothesis operationalizes a different prerequisite already present in the original source. Global novelty not established; no new unique source claimed.

## Actual offline logic test
Gate: (id,status)=>!id?"MISSING_ID":status==="uploaded"?"ELIGIBLE_FOR_OTHER_CHECKS":"NOT_READY"
[
  {
    "id": "id",
    "status": "uploaded",
    "expected": "ELIGIBLE_FOR_OTHER_CHECKS",
    "actual": "ELIGIBLE_FOR_OTHER_CHECKS"
  },
  {
    "id": "id",
    "status": "pending",
    "expected": "NOT_READY",
    "actual": "NOT_READY"
  },
  {
    "id": "id",
    "status": "failed",
    "expected": "NOT_READY",
    "actual": "NOT_READY"
  },
  {
    "id": "id",
    "status": null,
    "expected": "NOT_READY",
    "actual": "NOT_READY"
  },
  {
    "id": "",
    "status": "uploaded",
    "expected": "MISSING_ID",
    "actual": "MISSING_ID"
  }
]
All five expected outcomes matched. Synthetic inputs only, not live API verification. The gate assumes the status was obtained for the same ID; it does not implement status retrieval or prove freshness.

## Next
Independent review of historical upload lifecycle and asynchronous dependency counterexamples; verify visual completeness and global semantic dedup. Do not assign a slot until independently accepted.
Inputs: {"docs/notion/research/v2/protocol.md":"298810d83afe7eb9fbe9e3dcfdb86f26d94c3b3e","docs/notion/research/v2/events/auto-20261210-0840-file-object.md":"269f36ef11fe08278d032d2808383c776c05cf40","docs/notion/research/v2/events/manual-20261210-simplified-emoji-target-write.md":"86c422c796ccb7060e017af88549910e9dfb53ec","docs/notion/research/v2/supervision/novelty-review-auto-20261210-1544-file-object.json":"e5e2dec471e1886db50e8fed422c74bfe5a84aa1"}
Research only; no production, TEST, deployment, permissions, personal data, secrets, costs or schedule changes.
