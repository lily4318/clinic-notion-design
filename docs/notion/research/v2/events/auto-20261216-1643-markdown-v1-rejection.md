# Markdown retrieval — version migration rejection boundary
Trace: AUTO-20261216-1643-MARKDOWN-V1-REJECTION
Canonical ID: notion-dev:reference/retrieve-page-markdown (existing AUTO-160; no new unique source).
Source: https://developers.notion.com/reference/retrieve-page-markdown
Publisher: Notion; accessed 2026-12-16; publication/update date not displayed.
Baseline: 5735e6557307e308c41dd61c21ff7a1768d67e25
State: PARTIAL; slot: null; formal increment: 0.

## Learn
Read returned text lines 0–740, including SDK/curl and other language examples, status examples, use cases, unknown blocks, headers, query and response schema. Collapsed warning attributes and visual completeness not verified. No live Notion calls.
Lines 609, 644–650, 668–677 establish that API 2026-12-01 defaults to markdown v2 and explicitly rejects v1 with HTTP 400 validation_error. API 2026-03-11 defaults to v1. This turns earlier future deprecation into a concrete version boundary. The parameter enum still lists v1, so enum membership alone is insufficient to establish validity for a particular header.

## Distill
Candidate counterexample: an offline backend documentation reader upgrades its API header but keeps an explicitly configured v1 query to preserve the legacy parser. A generic enum validator accepts the request, but the documented server contract rejects it. Retrying the same request cannot fix that deterministic mismatch. Validate header/query compatibility before a read, and migrate the parser together with the syntax selection. Do not silently downgrade the API header or treat rejection as missing page content. No additional business database is needed.
Boundary: this is a documented GET contract, not a tested SDK or server behavior; do not extrapolate to other endpoints without reading them. Default syntax change and explicit rejection are separate cases. Unknown future API versions require current documentation.

## Compare
Read AUTO-160 and AUTO-161 in full; both already cover syntax differences, deprecation and incomplete retrieval. AUTO-160 predicts future rejection but does not identify the exact API cutoff or the enum/header contradiction. Also inspected versioning events auto-20261211-0440-versioning-generated-links and manual-20261209-1107-unblock-versioning for relevant lines. Candidate delta is the concrete version-dependent rejection and preflight counterexample, not generic version mismatch or a new source. Latest tree filename check found no other markdown event or target collision. Global semantic dedup and independent review pending.

## Next
Independent reviewer should compare the official Markdown versions guide and all historical migration counterexamples, verify the exact cutoff and whether the enum/header counterexample is genuinely distinct. No slot assignment until full evidence and independent acceptance. No Notion/TEST, deployment, permissions, private data or costs changed.
