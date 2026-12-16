# File Upload — uploaded does not mean durably attached
Trace: AUTO-20261216-1743-FILE-UPLOAD-ATTACHMENT-EXPIRY
Canonical candidate: notion-api:file-upload
Source: https://developers.notion.com/reference/file-upload
Publisher: Notion; accessed 2026-12-16; publication/update date not displayed.
Baseline: 717f902c09ccdc822c5edd4cc86ad2a927648097
State: PARTIAL; slot: null; formal rounds: 0.

## Learning
Read all returned substantive text lines 20–56, including lifecycle explanation and field table. Visual completeness not independently verified. Lines 39–48 distinguish upload completion from attachment: an uploaded object can retain an expiry timestamp until attached; null expiry indicates prior attachment. Expired or failed uploads are unusable. Lines 53–56 distinguish pending multipart running length and external import result.

## Distillation
Candidate counterexample: a reimbursement evidence importer successfully sends a file, queues attachment until the next day, and records the upload as permanently available solely from uploaded status. If never attached before expiry, the queued attachment may no longer be possible. Check current status and attachment deadline before deferred attachment; confirm the intended target actually contains the attachment before marking the business operation complete. Null expiry indicates some attachment, not necessarily the intended target. No exact expiry duration or live API outcome asserted. Use existing business record and stable identifiers, not an extra business database solely for this condition. Distinguish upload expiry from temporary download URL expiry.

## Comparison
Actually read auto-20261210-0840-file-object.md and auto-20261211-0040-file-upload-state.md in full. First concerns cached download URL expiry; second concerns premature attachment before upload completion. This candidate concerns post-upload but pre-attachment expiry, a distinct lifecycle interval. Latest tree checked for matching filenames and target absence; historical aliases and global semantic overlap remain unverified. No new unique source claimed yet.

## Next
Independent reviewer should compare the working-with-files guide and historical aliases, confirm completeness and novelty, and only then assign an eligible slot. No live API test, no Notion/TEST, deployment, permission, personal data, secret, cost or schedule changes.
