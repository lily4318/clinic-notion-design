# File Upload — provisional byte count is not final file size
Trace: AUTO-20261217-1643-UPLOAD-LENGTH-PROVISIONAL
Canonical candidate: notion-api:file-upload (existing source)
Source: https://developers.notion.com/reference/file-upload
Publisher: Notion; accessed 2026-12-17; publication/update date not displayed.
Baseline: 1d59b577676aafdb8ea9089e71b9005b3c15a90a
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Read all substantive extracted lines 21–56, including lifecycle and field table. Line 53 describes content_length during pending multipart uploads as a cumulative value subject to recalculation at completion. Lines 45–48 distinguish pending, uploaded and unusable terminal states. Visual completeness not independently certified. Initial send-file-upload and uploading-larger-files URLs were inaccessible; switched to readable object reference.

## Distill
Candidate counterexample: a reimbursement importer copies a pending upload's byte count into its final audit manifest, then completes the upload without refreshing the manifest. The recorded size can remain provisional even if attachment succeeds. Read final size from the completed upload object rather than freezing an intermediate count; keep unknown if final length is absent. This is a metadata integrity issue distinct from missing finalization or premature attachment. A final size is not a checksum, proof of content identity, or proof of attachment to the intended record. No extra business database needed; update existing manifest only when required.

## Compare
Read full auto-20261210-0840-file-object.md, auto-20261211-0040-file-upload-state.md, auto-20261216-1743-file-upload-attachment-expiry.md and auto-20261217-1544-multipart-finalization.md at baseline 1d59b577676aafdb8ea9089e71b9005b3c15a90a. The expiry event already mentions the running length field, but its counterexample concerns delayed attachment; the finalization event concerns missing completion. This candidate applies the known field semantics to stale audit metadata, not a claim of new field discovery. Latest tree checked for related filenames and target absence; no slot assigned. Global semantic novelty and historical aliases remain unverified.

## Next
Independent reviewer assess whether stale manifest counterexample is sufficiently distinct from existing lifecycle and stale metadata studies; verify visual completeness and global dedup. No native API or offline test performed. No new unique source claimed. Research only; no production, TEST, deployment, permissions, personal data, secrets, costs or schedule changes.
