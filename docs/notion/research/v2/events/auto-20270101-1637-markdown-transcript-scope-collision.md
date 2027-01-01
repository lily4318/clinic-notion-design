# Markdown retrieval — scope-sensitive snapshot identity
Trace: AUTO-20270101-1637-MARKDOWN-TRANSCRIPT-SCOPE-COLLISION
Canonical ID: notion-dev:reference/retrieve-page-markdown (existing AUTO-160).
Source: https://developers.notion.com/reference/retrieve-page-markdown
Publisher: Notion; accessed 2027-01-01; publication date not displayed; API 2026-12-01.
Baseline: 2f95f05666c3e011e35215b08d8154e09e62e4aa
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official original, extracted lines 0–740, including language examples, error responses, use cases, unknown blocks, parameters and response schema. Collapsed warning attributes and visual completeness not independently verified. Lines 662–666 specify that transcript inclusion defaults to false and the excluded transcript is represented by a URL placeholder. Lines 694–708 identify the response ID as the page or block, not the requested content scope. No live API calls.

## Distill
AUTO-160 already identifies omitted transcripts as incomplete backup; do not claim that as new. Candidate delta: two authorized snapshots of the same page, one intentionally summary-only and one transcript-inclusive, have the same page identity but different requested scope. A cache keyed only by page ID can return a summary-only snapshot for a transcript-inclusive request, even if both callers correctly set their desired options. Conversely it could return more content than the summary-only caller requested. This is a hypothetical consumer cache defect, not documented server behavior. Include requested transcript scope in existing cache identity or avoid cross-scope reuse; do not create another business database. Scope matching is necessary but not sufficient for authorization, freshness or completeness. Never use this to fetch actual transcripts without authorization.

## Compare
Read nine matching historical research and supervision files at baseline, including AUTO-160, AUTO-161, markdown-v1-rejection, export-markdown-callout-html, markdown-unknown-id-cap, markdown-recovery-code-literal, meeting-note-source-placement and related reviews (ten matching files in total if counting all three supervision records). Existing work covers omitted transcript, version mismatch, recovery, literal placeholders, source placement and mutable titles. The specific cross-request cache scope collision is a candidate distinction, not global novelty. No slot claimed. Prewrite latest tree confirmed target absent; same source already exists.

## Next
Independent reviewer should compare cache-key and authorization-scope histories beyond filename matches, verify source and assess whether this consumer counterexample is genuinely distinct. No native tests, no formal acceptance, no Notion/TEST, permissions, deployment, personal data or cost changes.
