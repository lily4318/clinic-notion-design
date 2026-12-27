# Multipart upload — successful callback count is not part coverage
Trace: AUTO-20261227-2236-UPLOAD-PART-COVERAGE
Canonical candidate: notion-api:send-file-upload (existing source)
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-27; update date not displayed; API 2026-12-01.
Baseline: ed21813caa465f6ab04c7734adfe67a9db4ab813
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened official original, extracted lines 103–833 of 842, including language examples, errors, request and response schema. Lines 664 and 721 require successful transmission of each numbered part before completion and define the part-number range. Expanded nested fields and visual completeness not verified.

## Distill
A reimbursement attachment worker expecting three parts receives successful callbacks for parts 1, 1, 3 (e.g. duplicated local notification). A raw callback count of three falsely permits finalization while part 2 has no success evidence. Track coverage of the expected numbered parts in existing transient job state; no additional business database. This differs from arrival-order reconstruction: even sorted callbacks cannot fill a missing part. Assumes callbacks reliably identify the logical part and success; does not establish server retry idempotency, duplicate transmission behavior or actual completion success. Reconcile uncertain outcomes rather than assuming retries are safe.

## Compare
Read related records at latest baseline: docs/notion/research/v2/events/auto-20261217-1544-multipart-finalization.md; docs/notion/research/v2/events/auto-20261219-0945-upload-filename-normalization.md; docs/notion/research/v2/events/auto-20261219-2137-multipart-arrival-order.md; docs/notion/research/v2/events/auto-20261219-2340-multipart-header-boundary.md; docs/notion/research/v2/events/auto-20261225-1845-upload-mime-inference-boundary.md; docs/notion/research/v2/events/auto-20261226-0935-filename-byte-budget.md. Finalization already requires reliable per-part success; arrival-order research preserves logical indices for reconstruction. Candidate is the specific duplicate-notification/missing-index counterexample, a refinement of those principles, not a new source or proven globally novel result. Filename and MIME records concern different constraints. No slot assigned; global semantic dedup and independent acceptance pending.

## Offline test
[{"ids":[1,2,3],"n":3,"expected":true,"actual":true},{"ids":[1,1,3],"n":3,"expected":false,"actual":false},{"ids":[3,1,2],"n":3,"expected":true,"actual":true},{"ids":[1,2,4],"n":3,"expected":false,"actual":false},{"ids":[1,2],"n":3,"expected":false,"actual":false}]
5/5 matched. Synthetic coverage predicate only, no native API test.

## Next
Independent reviewer assess overlap with finalization and arrival-order research; merge or reject if redundant. Verify source completeness and global dedup before slot assignment. No Notion/TEST, deployment, permissions, personal data, secrets or costs.
