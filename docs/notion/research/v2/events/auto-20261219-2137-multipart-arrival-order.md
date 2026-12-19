# Multipart upload — arrival order is not logical part order
Trace: AUTO-20261219-2137-MULTIPART-ARRIVAL-ORDER
Canonical candidate: notion-api:send-file-upload (existing source)
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-19; publication/update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: 5de0b568f9aaf7a0c967142224ef41a265cfa03f
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened original, extracted lines 103–833 of 842 including language examples, error examples, request and response schema. Line 664 permits concurrent and out-of-order part transmission, with explicit part_number and successful transmission of every part before completion. Line 721 gives part number bounds. Remaining lines, expanded child schema and visual completeness unverified.

## Distill
A client-side audit routine that concatenates successful chunks in callback arrival order can report the wrong content even when the numbered upload itself is valid. Synthetic reimbursement document split into A/B/C, callbacks arrive 3/1/2: arrival-order reconstruction yields C/A/B, logical numbered reconstruction A/B/C. Preserve logical part indices in existing transient upload job state; do not create a business database. Completion and counters alone do not establish client-side content identity. This is a client-side inference, not a claim about server corruption, duplicate part retry semantics or checksum support.

## Compare
Read full related events at latest baseline: auto-20261217-1544-multipart-finalization.md, auto-20261217-1643-upload-length-provisional.md, auto-20261219-0945-upload-filename-normalization.md. Existing finalization, provisional size and filename collision principles are not new; candidate distinction is asynchronous callback order versus logical reconstruction. Global semantic dedup and independent review pending; no slot claimed.

## Offline test
Executed JavaScript synthetic reconstruction: arrival=CAB; numbered=ABC; expected CAB and ABC respectively; PASS. Not a native API test.

## Next
Independent review against historical asynchronous ordering and upload guide; verify source completeness and reject if overlapping. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
