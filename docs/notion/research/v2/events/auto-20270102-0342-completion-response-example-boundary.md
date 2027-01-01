# Multipart completion — generated response example is not a success invariant
Trace: AUTO-20270102-0342-COMPLETION-RESPONSE-EXAMPLE-BOUNDARY
Canonical candidate: notion-api:complete-file-upload (existing source)
Source: https://developers.notion.com/reference/complete-file-upload
Publisher: Notion; accessed 2027-01-02; update date not displayed; API versions 2026-03-11 and 2026-12-01.
Baseline: 6907cb35459970e3a66a987ff63e247157e452bc
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened official original, extracted lines 103–765 including language examples, HTTP response examples and schema. Lines 348–368 describe multipart finalization after successful transmission. Lines 499–525 show a generated HTTP 200 example containing pending status, equal part counters, a successful import result and in_trash=true. Lines 705–740 separately enumerate status and nullable metadata. Collapsed child attributes and visual completeness not verified.

## Distill
The generated example is not a reliable fixture for a successful business transition: its fields combine pending status with successful import metadata. A developer who copies this example into a mock and asserts that HTTP 200 alone marks an attachment job finished may pass a test despite never observing uploaded status. Conversely, treating the generated example as evidence that the live API actually returns this combination would overstate the source. Separate transport response, documented lifecycle predicate, and synthetic fixture expectations. Use existing job state; no new business database. Do not infer native response combinations, retry behavior or attachment success from generated examples.

## Compare
Read full auto-20261217-1544-multipart-finalization.md, auto-20261227-2236-upload-part-coverage.md and auto-20261211-0040-file-upload-state.md at 6907cb35459970e3a66a987ff63e247157e452bc. They already cover explicit finalization, distinct part coverage and uploaded readiness. Do not claim those as new. Candidate refinement is documentation-example contamination of mock acceptance tests, not a new lifecycle rule. Global semantic dedup and independent acceptance pending; same source already exists, no slot assigned.

## Next
Independent reviewer compare historical mock/fixture and HTTP status counterexamples; reject or merge if redundant. Verify nested schema and actual contract separately; no live API test performed. Research only, no Notion/TEST, deployment, permissions, personal data, secrets or costs.
