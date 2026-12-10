# File object — bounded original reading
Trace: AUTO-20261210-0840-FILE-OBJECT
Canonical candidate: notion-api:file-object
Source: https://developers.notion.com/reference/file-object
Author: Notion documentation; publication/update date unknown; accessed 2026-12-10.
Baseline: d0518de0fdef01b6de2a4bdf39a041ae7c99ab9b
State: PARTIAL; slot: null; certified: 0.
Read rendered lines 21–151 including four field tables and JSON examples. No substantive media visible in extraction; original rendering not independently checked.
Evidence: lines 33–66 distinguish file, file_upload and external variants; 67–95 describe temporary hosted URLs and expiry_time; 96–122 describe uploaded ID reuse and uploaded status; 123–149 describe external HTTPS references returned unchanged.
Counterexample hypothesis (not globally novel or tested): a deferred attachment worker stores a hosted URL at enqueue time, then executes after its expiry; the underlying attachment still exists but retrieval fails. A retry using the same cached URL repeats failure. Preserve a stable resource locator and obtain fresh file metadata at execution; distinguish hosted URL expiry from external server availability and uploaded-ID attachment semantics. External URL persistence in API responses does not guarantee remote content availability. No live system changes or tests.
Initial headers URL retrieval failed as inaccessible; switched to file-object, not another status-code or request-limit candidate.
Blockers: FULL_ORIGINAL rendering verification, HISTORICAL_COVERAGE, SEMANTIC_DEDUP, NOVELTY, INDEPENDENT_READ, SLOT, independent acceptance. No R1–R10 assignment. Historical alias comparison not yet performed.
