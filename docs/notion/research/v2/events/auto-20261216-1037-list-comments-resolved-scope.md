# List comments — resolved-thread visibility boundary
Trace: AUTO-20261216-1037-LIST-COMMENTS-RESOLVED-SCOPE
Canonical candidate: notion-api:list-comments
Source: https://developers.notion.com/reference/list-comments
Publisher: Notion; accessed 2026-12-16; publication/update date not displayed; API version 2026-12-01 shown.
State: PARTIAL; slot: null; formal increment: 0.
Baseline: 1d2e3cf38400ab1043cf5f18717ee8fab1b87739

## Evidence and distillation
Read returned official text lines 103–798, including duplicated SDK examples, response examples, endpoint scope, errors, parameters and response schema. The endpoint lists unresolved comments for a specified page or block (line 388); cursor pagination is documented at 686 and 720–740; read-comment capability is required (690). Response example includes discussion_id, property_id, original_content_deleted and has_pending_attachments (533–597). Nested interactive schema and visual completeness not independently verified.
Knowledge: exhausting pagination only exhausts the endpoint's visible unresolved-comment scope, not historical discussions. An empty successful list cannot establish that a page never had objections. A forbidden response is also not an empty successful list.
Counterexample: a grant adjustment reviewer raises an objection, then the discussion is resolved after clarification. A later export returns zero unresolved comments. A workflow that interprets zero as 'no objection ever raised' erases the distinction between prior objection and no objection. This is a hypothetical scope counterexample, not a live Notion test.
Boundary: use comments for current discussion visibility; do not infer historical review completeness or approval. If historical approval evidence is actually required, preserve the decision in the existing authoritative review record rather than creating a duplicate comment database. No claim that this endpoint retrieves resolved threads or that resolution proves approval.

## Comparison
Read related historical files at latest baseline: docs/notion/research/notion-deep-study-auto-20261121-1739-api-pagination.md; docs/notion/research/notion-deep-study-auto-20261122-2136-property-comments-and-conditional-color.md; docs/notion/research/v2/events/auto-20261213-1144-pagination-template-envelope.md. AUTO-134 already distinguishes property comments from immutable audit evidence and absent comments from approval when annotation is unsupported. The narrower proposed distinction here is a successful, fully paginated unresolved-only endpoint after a previously existing thread is resolved. General audit warning is not claimed as new. Local filename and related-text comparison only; global semantic dedup and independent acceptance pending. No R slot assigned.

## Next
Independent reviewer should compare resolved-thread visibility with all historical comment/audit and pagination examples, verify full source including nested schema, and determine whether the narrower counterexample is genuinely distinct. No live Notion calls, permission changes, deployment or costs.
