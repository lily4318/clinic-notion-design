# Custom block query — retained rows during error
Trace: AUTO-20261219-1040-CUSTOM-BLOCK-QUERY-STALE-ERROR
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: Notion, https://developers.notion.com/custom-blocks/reference/data-source-queries ; accessed 2026-12-19; publication/update date not displayed.
Baseline: eeada5a41016110d26e8204498575b68ef4f11da
State: PARTIAL; slot: null; formal credit: 0.
## Learn
After inaccessible create-file-upload URL, switched to readable official Data source queries text. Read returned sections from API through Related APIs, including subscription lifecycle, filters, row limits, property table and grants. Visual completeness not verified. Subscribe to rows section specifies that error snapshots retain last loaded rows for the current binding; changing binding clears previous rows while loading. Initial timeout does not close subscription; later success can recover. No idle timeout after first result.
## Distill
Synthetic counterexample: a grant summary previously showed 50 pending records; a subsequent query error retains those rows. A UI that checks only nonempty items or hasMore may present old totals as current despite error. Conversely, on binding change an empty loading snapshot is not evidence of zero matching records. Gate authoritative totals on success; optionally label retained data as stale, distinguish loading from empty success, and allow recovery without creating duplicate subscriptions. No additional business database required.
Boundary: SDK subscription snapshots only; success does not establish global access completeness or transaction consistency. No native test or deployment.
## Compare
Read auto-20261219-0740-custom-block-query-clamp.md and auto-20261216-1840-webhook-subscription-evolution.md in full. Same canonical source already studied; no new source or slot claimed. Prior clamp event concerns truncation on successful result, webhook event concerns selected event coverage; this candidate concerns retained rows on error and binding changes. Latest tree filename screening for stale/snapshot/subscription/query; additional historical semantic comparisons pending, not proof of novelty.
## Next
Independent review of overlap with stale-data and query-state studies, visual completeness and full semantic dedup; reject if redundant. No formal R1–R10 credit, no Notion/TEST, deployment, permissions, private data or cost changes.
