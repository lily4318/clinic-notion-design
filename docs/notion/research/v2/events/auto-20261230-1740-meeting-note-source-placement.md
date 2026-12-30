# Meeting note source determines placement and title stability
Trace: AUTO-20261230-1740-MEETING-NOTE-SOURCE-PLACEMENT
Canonical candidate: notion-api:create-meeting-note
Source: https://developers.notion.com/reference/create-meeting-note
Publisher: Notion; accessed 2026-12-30; publication/update date not established; API version 2026-12-01.
Baseline: f51cdce1b1611d2e13e3dab7dfc790c98234d4d0
State: PARTIAL; slot: null; formal rounds: 0.

## Evidence and distillation
Opened official original, 871 extracted lines; examined examples and response codes 106–696 and substantive endpoint description, source table, processing, requirements and schema 697–864. Collapsed child schemas and visual completeness not verified.
Lines 698–702 distinguish uploaded media with explicit parent from an existing hosted media block with implicit adjacent placement. Lines 705–708 distinguish asynchronous processing and provisional title from stable identity. Lines 709–714 describe capability and availability limits. A file upload must finish before note creation; note creation is not completion of transcription.
New candidate rule: choosing the existing-block source determines placement from that block, rather than allowing an arbitrary destination parent. A supplied title may change when summary processing finishes. Use the returned ID as identity, not the title or presumed destination.
Counterexample (synthetic): a training-material workflow expects a meeting note to appear in a separate review page, but chooses a media block on the source lesson page. Searching the review page by the initial title may find nothing even after successful creation, because the note is adjacent to the source and its title may change. Prefer explicit-parent upload when that placement is required and authorized; otherwise retain the existing source location and track the returned ID. Do not duplicate databases or media merely to compensate for a mistaken assumption.
Boundary: existing block must be supported Notion-hosted media; source type is not a general move operation. No assumption about access, plan entitlement, actual processing time or successful transcript. No real recordings, API writes or costs.

## Comparison
Latest tree filename scan for meeting/notetaker/transcri/idempotency/retry/async identified AUTO-147 status-codes-retry-safety, read in full. Its ambiguous-write retry and success-vs-completeness rules overlap; those are not claimed as new. Its eight hypotheses do not address source-dependent placement plus mutable title. No meeting-specific filename matched. This is local comparison only; global content/alias/semantic dedup and independent review remain pending.

## Next
Independent reviewer should inspect the collapsed source variants and related block-object documentation, search historical content for placement/title overlap, and verify the counterexample without live writes. No slot assigned.