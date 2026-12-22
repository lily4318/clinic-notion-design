# Comments — cross-page discussion reconstruction
Trace: AUTO-20261223-0635-COMMENT-CROSS-PAGE-GROUPING
Canonical candidate: notion-api:working-with-comments
Source: https://developers.notion.com/guides/data-apis/working-with-comments
Publisher: Notion; accessed 2026-12-23; publication date not shown; API examples 2026-12-01.
Baseline: 2ebdc5baeffaa00e7f2dc87cccb4e713bed13597
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, read substantive L80–464 of 471, including permissions, list, create, inline, update, delete and reply examples. L142–143 describes a flat chronological collection across discussions for a block; L165 describes pagination. Three screenshots (L94,114,388) not visually inspected. No live calls.

## Distill
Pagination completion and thread reconstruction are separate invariants. Synthetic grant review: page one contains A1,B1 and page two A2,B2. A renderer grouping by contiguous runs or resetting its group map on each page splits or mixes discussions even when all four unique comments are retrieved. Group by discussion_id across pages, retaining comment order within each group; do not infer thread membership from adjacency or page boundary. Existing IDs suffice; no additional business database. This is a proposed application invariant, not a guarantee of snapshot isolation or stable ordering during concurrent edits. Resolved comments remain outside the list scope; grouping is not approval evidence.

## Compare
Read all 12 related comment/pagination/cursor files at baseline (listed below). General pagination already covers cursor progression, row count, query context and ID dedup; resolved-scope event already covers incomplete historical visibility and mentions discussion_id. Lifecycle event concerns stale reply targets; partial-response event concerns duplicate writes. Candidate delta is reconstruction of interleaved thread membership across page boundaries even when collection completeness and uniqueness hold. Not a new general pagination principle; global semantic dedup and independent acceptance pending. Existing same-canonical events have null slots; no formal slot claimed.
- docs/notion/research/notion-deep-study-auto-20261121-1739-api-pagination.md @ fd97e931c0d5ed3aa170b1240f0425a3c00e75f8
- docs/notion/research/notion-deep-study-auto-20261122-1938-list-views-pagination.md @ 6e0e9b20b5c474846cae5f66cf911b0c538345e2
- docs/notion/research/notion-deep-study-auto-20261122-2136-property-comments-and-conditional-color.md @ b8cb01d466608ea4aaf3e73efe48c3bd06622ef7
- docs/notion/research/notion-deep-study-auto-20261123-0541-retrieve-page-property-pagination.md @ 0063110d5ece48dee68945179fef8e4698159126
- docs/notion/research/notion-deep-study-auto-20261124-0238-page-property-pagination.md @ db1f457eeb4e86f0645be9169d6dbe370f73d643
- docs/notion/research/v2/events/auto-20261213-1144-pagination-template-envelope.md @ 48608f030637ac11c1aef1a6069ae1718c43c9ee
- docs/notion/research/v2/events/auto-20261216-1037-list-comments-resolved-scope.md @ b13c9d11c992cef90ae977ab3d8ce0691ba22c77
- docs/notion/research/v2/events/auto-20261217-1944-pagination-resume-context.md @ 58cfdf9bced4c3c38866c681b15444ac31d36e61
- docs/notion/research/v2/events/auto-20261221-1745-export-html-resolved-comments.md @ b4127c5fc48ceb2b321b79c55d2aadf010a072e0
- docs/notion/research/v2/events/auto-20261223-0140-comment-write-partial-response.md @ ea07a73ccee177a12d360c0a4fe73cc0a604d675
- docs/notion/research/v2/events/auto-20261223-0341-comment-discussion-lifecycle.md @ be3d427e07604636a6a235e246af9e55032971ac
- docs/notion/research/v2/supervision/20261217-pagination-resume-e2-review.md @ 7674fdff6c84b4999e85efc1a3c33600d7e769dc

## Offline checks
[{"actual":{"A":["1","3"],"B":["2","4"]},"expected":{"A":["1","3"],"B":["2","4"]}},{"actual":{},"expected":{}},{"actual":{"A":["1","2"]},"expected":{"A":["1","2"]}}]
3/3 PASS for synthetic grouping only; no native API test, no cursor or concurrency implementation tested.

## Next
Independent reviewer compare thread grouping with remaining historical semantic aliases, inspect screenshots, and reject if equivalent. Move to a substantially different source rather than accumulating more same-guide partials. No Notion/TEST, deployment, permission, personal data or cost changes.
