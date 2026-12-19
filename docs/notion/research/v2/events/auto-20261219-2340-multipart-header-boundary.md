# Send a file upload — header/body boundary coupling
Trace: AUTO-20261219-2340-MULTIPART-HEADER-BOUNDARY
Canonical candidate: notion-api:send-file-upload (existing source)
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-19; update date not displayed; API version 2026-12-01 (also lists 2026-03-11).
Baseline: c751efd8b12cefdf66eb7e93d7e7399c6199bd3e
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened official original, extracted lines 103–833 of 842 including repeated language examples, errors and request/response schema. Lines 662–663 distinguish send encoding from JSON endpoints and require the multipart delimiter parameter; libraries can generate it when the caller does not override the header. Lines 139–144 illustrate explicit matching header and body delimiters. Final lines, collapsed child schema and visual completeness not verified.

## Distill
A shared reimbursement upload client may correctly select multipart instead of JSON yet still overwrite the automatically generated header with a bare multipart media type or a stale delimiter from a previous request. The body is valid in isolation but the header cannot describe it. Let the form encoder own both body and header, or derive both from the same explicit delimiter when manually serializing. Retain existing client abstraction; no extra business database. This is a transport contract, not evidence of a particular Notion error code, retry safety, attachment success or server defect.

## Compare
Read full arrival-order, filename-normalization, finalization, upload-length-provisional and file-upload-state events. They concern logical chunk order, normalized identity, completion, provisional metadata and readiness, not header/body coupling. Latest tree checked for target and related same-source events; no occupied named slot in inspected same-source records. Global semantic dedup and independent acceptance remain pending.

## Offline synthetic check
[{"header":"application/json","bodyBoundary":"abc","expected":false,"actual":false},{"header":"multipart/form-data","bodyBoundary":"abc","expected":false,"actual":false},{"header":"multipart/form-data; boundary=xyz","bodyBoundary":"abc","expected":false,"actual":false},{"header":"multipart/form-data; boundary=abc","bodyBoundary":"abc","expected":true,"actual":true}]
4/4 expected outcomes matched. Simplified delimiter equality check only, not a MIME parser or live API test; quoted parameters and full multipart grammar outside scope.

## Next
Independent reviewer compare historical transport/request encoding aliases and official upload guide; verify completeness and novelty before slot assignment. Research only; no Notion/TEST, deployment, permissions, personal data, secrets or costs.
