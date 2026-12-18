# Custom blocks query — limit clamp versus actual truncation
Trace: AUTO-20261219-0740-CUSTOM-BLOCK-QUERY-CLAMP
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: Notion Docs, https://developers.notion.com/custom-blocks/reference/data-source-queries ; accessed 2026-12-19; publication/update date not displayed.
Baseline: 68d8bd6f6d1eefd481961af40c79a5bd52f84c8a
State: PARTIAL; slot: null; formal credit: 0.
## Learn
Read returned official original text from Query and subscription through Related APIs, including snapshot types, row limits, filter tables, property support, date values and grants. Visual completeness and linked pages not certified. Row limits section distinguishes limitClamp (requested/applied limit) from hasMore (additional matching rows); example 1005 requested, 999 applied, 50 matches, hasMore false. SDK queries lack cursor/offset; increasing limit replaces snapshot. At maximum limit with hasMore true, use smaller filtered subsets.
## Distill
Counterexample: a custom block displays a synthetic grant ledger with 50 matching records and a requested limit of 1005. Treating any limitClamp as evidence of missing rows falsely marks this result incomplete. Conversely a successful snapshot with hasMore true must not be called exhaustive. Use status and hasMore for matching-row completeness, retain clamp as diagnostic metadata; no new business database. This applies to custom-block SDK snapshots, not REST query pagination, access completeness, or snapshot consistency across partitions. No deployment or native testing.
## Compare
Read historical AUTO-148 large-data-source-query-cap, AUTO-166 query-data-source-cap-and-archive, and auto-20261217-1944-pagination-resume-context in full. They cover REST truncation and cursor context; the general completeness principle overlaps, but the false-positive clamp case and cursorless SDK contract are candidate distinctions. Latest tree filename check found no custom-block/query-clamp/sdk-query study; not global semantic dedup or proof of uniqueness. No formal slot occupied by this event.
## Next
Independent review of SDK source identity, visual completeness and semantic overlap; reject if merely restating existing completeness rules. Verify hasMore and clamp cases in offline synthetic model if useful; no Notion/TEST, deployment, permission or cost changes.
