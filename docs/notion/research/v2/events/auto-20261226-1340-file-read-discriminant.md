# File retrieval — post-attachment discriminant
Trace: AUTO-20261226-1340-FILE-READ-DISCRIMINANT
Canonical candidate: notion-guide:retrieving-files
Source: https://developers.notion.com/guides/data-apis/retrieving-files
Publisher: Notion; accessed 2026-12-26; update date not displayed. Examples use API 2026-12-01.
Baseline: c21d6a342f97e49d2650c74af4ae62fd2eea8cbe
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened original, all substantive extracted lines 85–157 of 163, including object variants, page block and database property examples, signed URL lifetime and next-step note. Visual completeness not independently verified.
## Distill
Lines 94–98 explicitly state API-uploaded references become hosted file objects after attachment. Lines 114–126 and 139–155 show hosted retrieval shape. Candidate counterexample: a reimbursement attachment reader chooses its parser from remembered upload origin rather than returned type. An API-origin attachment now has file.url, not file_upload.id; a parser hardwired to upload origin cannot read it. Dispatch on actual response discriminant and validate corresponding payload. Do not infer original upload channel from hosted type. This is distinct from checking readiness or expiry. Existing attachment property suffices; no extra provenance database unless business audit independently requires it. No assertion of live endpoint behavior beyond documented contract.
## Compare
Full reads: auto-20261210-0840-file-object.md (variants already known; stale URL counterexample), auto-20261211-0040-file-upload-state.md (premature attachment), auto-20261216-1743-file-upload-attachment-expiry.md (post-upload pre-attachment expiry), novelty-review-auto-20261210-1544-file-object.json (stale URL review). Variant taxonomy is not new; candidate difference is origin-based parser failure after conversion. Global semantic overlap and source alias remain pending; no new unique source claimed. Latest tree checked for direct matching retrieval/discriminant filenames and target absence; not global content dedup.
## Offline test
[
  {
    "o": {
      "type": "file",
      "file": {
        "url": "synthetic"
      }
    },
    "expected": "HOSTED",
    "actual": "HOSTED"
  },
  {
    "o": {
      "type": "external",
      "external": {
        "url": "synthetic"
      }
    },
    "expected": "EXTERNAL",
    "actual": "EXTERNAL"
  },
  {
    "o": {
      "type": "file_upload",
      "file_upload": {
        "id": "synthetic"
      }
    },
    "expected": "UPLOAD_REFERENCE",
    "actual": "UPLOAD_REFERENCE"
  },
  {
    "o": {
      "type": "file",
      "file_upload": {
        "id": "synthetic"
      }
    },
    "expected": "UNKNOWN",
    "actual": "UNKNOWN"
  }
]
4/4 matched. Synthetic classifier only; no native API test, URL validity or access proof.
## Next
Independent review against file-object and historical attachment parser cases; verify original visual completeness and global dedup before slot assignment. Research only; no Notion/TEST, deployment, permission, personal data, secrets, cost or schedule changes.
