# Send a file upload — filename normalization is not identity
Trace: AUTO-20261219-0945-UPLOAD-FILENAME-NORMALIZATION
Canonical candidate: notion-api:send-file-upload
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-19; update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: 83b4b36f75ac3344b58b1f23f7a7348f88f5b3b7
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened original; inspected extracted lines 103–831 including duplicated language examples, error examples, endpoint description, request and response fields. Lines 665–667 specify a byte-based filename limit, normalization of multipart filenames, and precedence of the filename specified at creation. Nested response attributes, final lines and visual completeness not verified.

## Distill
Candidate counterexample: two reimbursement attachments have distinct local filenames, one containing whitespace and the other an underscore. Multipart normalization can map them to the same displayed name. A reconciliation routine keyed only by normalized filename can conflate separate evidence records even if both uploads succeed. Use existing stable upload identifiers and intended attachment target for reconciliation; treat names as presentation metadata, not unique keys. An explicit creation filename takes precedence over the multipart name, so a mismatch alone is not evidence of corrupt bytes. No claim that Notion rejects duplicates or overwrites files; no native API test. No extra business database required.

## Compare
Read five existing upload events in full (file-upload-state, attachment-expiry, list-file-uploads-connection-scope, multipart-finalization, upload-length-provisional) and the AUTO-62 supervision review. These address readiness, expiry, enumeration scope, finalization, provisional size and accessibility respectively. The candidate concerns non-injective filename normalization, not those lifecycle conditions. Latest tree checked for related filenames and target absence; global semantic dedup and historical aliases remain unverified. No unique source claimed.

## Next
Independent reviewer should compare historical unique-ID and file naming research, verify remaining source schema and visual completeness, and assess whether the normalization collision is sufficiently novel. No slot assignment or self-acceptance. Research only; no Notion/TEST, deployment, permissions, personal data, secrets, costs or schedule changes.
