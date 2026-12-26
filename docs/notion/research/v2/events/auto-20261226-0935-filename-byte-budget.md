# Filename byte budget includes extension
Trace: AUTO-20261226-0935-FILENAME-BYTE-BUDGET
Canonical candidate: notion-api:send-file-upload (existing source)
Source: https://developers.notion.com/reference/upload-file
Publisher: Notion; accessed 2026-12-26; update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: ef27e3b8f723c102c29f6eefb1145f09f16c77c6
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened original and read returned lines 103–833 of 842, including SDK examples, errors, request and response fields. Line 665 sets a 900-byte filename budget inclusive of explicit or inferred extension. Collapsed child fields, final lines and visual completeness not verified.

## Distill
The byte limit is already mentioned in the December 19 normalization event; do not claim it as a new fact. Candidate distinct counterexample: a reimbursement client validates a 299-character Chinese basename and then appends .pdf. Under UTF-8 the final name is 901 bytes, despite being only 303 characters. Even a byte-aware basename-only check passes 897 bytes but fails to reserve the suffix. Validate the effective full filename in the existing upload routine, reserving the extension; do not add a database or manual field. If extension or server normalization is unknown, do not claim definitive acceptance. This is a conservative client-side UTF-8 model, not a claim about server normalization order or native rejection codes.

## Compare
Read full events at baseline: auto-20261217-1544-multipart-finalization.md, auto-20261219-0945-upload-filename-normalization.md, auto-20261219-2137-multipart-arrival-order.md, auto-20261219-2340-multipart-header-boundary.md, auto-20261225-1845-upload-mime-inference-boundary.md. Normalization event already mentions byte limit but its counterexample concerns name collisions; MIME event concerns semantic document validity. Candidate focuses on suffix reservation and multibyte length. Latest relevant paths checked; no slot claimed, global semantic dedup pending.

## Offline test
[{"character":"a","count":896,"bytes":900,"expected":true,"actual":true},{"character":"a","count":897,"bytes":901,"expected":false,"actual":false},{"character":"收","count":298,"bytes":898,"expected":true,"actual":true},{"character":"收","count":299,"bytes":901,"expected":false,"actual":false}]
4/4 matched. UTF-8 length computed via percent-encoded byte counting; not a native API test.

## Next
Independent reviewer assess whether suffix-budget counterexample is sufficiently distinct from existing normalization and historical length-limit research; merge or reject if redundant. Verify remaining original schema and global dedup before slot assignment. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
