# List file uploads — connection scope is not workspace inventory
Trace: AUTO-20261216-1940-LIST-FILE-UPLOADS-CONNECTION-SCOPE
Canonical candidate: notion-api:list-file-uploads
Source: https://developers.notion.com/reference/list-file-uploads
Publisher: Notion; accessed 2026-12-16; publication/update date not displayed.
Baseline: 8246158866b8a465082c4d618b78b6e3761c4e3b
State: PARTIAL; slot: null; formal rounds: 0.

## Learning
Read extracted lines 0–754, including duplicated language examples, response examples, authorization, version, status filter and pagination fields. Line 362 limits listing to the current bot connection and orders newest first. Lines 663–691 describe status filtering and cursor/page size. Lines 708–748 describe response envelope; nested attributes collapsed, visual completeness unverified.

## Distillation
Candidate counterexample: a reimbursement importer switches from connection A to B, then enumerates all uploaded files using B, and treats absence of a known A upload as evidence that it expired or was never uploaded. Even exhaustive pagination under B does not establish workspace-wide absence because the endpoint is connection-scoped. Preserve the originating connection context in the existing integration job when relevant, and treat absence under another connection as inconclusive. Do not create a separate business database solely for this. No claim about cross-connection direct retrieval or permissions; no live API test. Status filtering further narrows results and is not evidence of global absence.

## Compare
Read full auto-20261211-0040-file-upload-state.md and auto-20261216-1743-file-upload-attachment-expiry.md. They address readiness and expiry before attachment respectively, not enumeration scope across connections. Latest tree filename check found no direct list-upload/connection-scope match; historical aliases and global semantic dedup remain unverified. No unique source or formal slot claimed.

## Next
Independent review should compare authentication, file-upload and search scope historical research, verify nested schema and source aliases, and assess semantic novelty before assigning a slot. Research only; no Notion/TEST, deployment, permissions, personal data, secrets, cost or schedule changes.
