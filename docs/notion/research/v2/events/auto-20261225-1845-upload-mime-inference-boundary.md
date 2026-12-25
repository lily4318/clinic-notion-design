# Send a file upload — inferred MIME is not business evidence
Trace: AUTO-20261225-1845-UPLOAD-MIME-INFERENCE-BOUNDARY
Canonical candidate: notion-api:send-file-upload (existing source)
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-25; publication/update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: 77e2defe507a0a2db24d039e294df8278c55859f
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened original, extracted lines 103–833: repeated SDK/request and error examples, endpoint contract, request and response fields. Line 665 specifies that a generic binary MIME label can be resolved using creation metadata or filename extension; if neither supplies a supported type the request fails. Lines 799–803 show nullable content_type. Nested response attributes, final lines and visual completeness not certified.

## Distill
Candidate: a reimbursement workflow receives a file classified as PDF through fallback inference and treats that classification as evidence that the document is a valid receipt. Even a genuinely valid PDF containing a blank page or unrelated text would defeat that business rule. Distinguish transport classification from document parsing and receipt acceptance. Do not claim that Notion accepts malformed or spoofed bytes: the cited contract does not establish byte-validation behavior or precedence when metadata conflicts. Keep existing attachment and review state; no new database or redundant manual MIME field needed. Applicable to workflows requiring semantic document verification, not simple file storage.

## Compare
Actually read three full events at 77e2defe507a0a2db24d039e294df8278c55859f: auto-20261219-0945-upload-filename-normalization.md (name collision and identity), auto-20261217-1643-upload-length-provisional.md (stale byte count), auto-20261211-0040-file-upload-state.md (readiness). The latter two already distinguish metadata/readiness from validity in general; this candidate narrows that distinction to MIME fallback and semantic receipt acceptance. Local candidate only, not proven globally novel. Latest tree checked for relevant filenames and target absence; no slot claimed. No native API test.

## Next
Independent reviewer compare generic validation and historical send-file-upload aliases, verify nested schema and assess whether the MIME-specific counterexample is sufficiently distinct. Merge or reject if redundant. No self-acceptance. Research only; no Notion/TEST, deployment, permissions, personal data, secrets or costs.
