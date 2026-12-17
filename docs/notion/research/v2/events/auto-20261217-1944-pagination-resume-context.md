# Pagination — resume context after interruption
Trace: AUTO-20261217-1944-PAGINATION-RESUME-CONTEXT
Canonical: notion-api:pagination (existing source); slot: null; State: PARTIAL; formal credit: 0.
Source: Notion Docs, https://developers.notion.com/reference/pagination ; accessed 2026-12-17; publication date not displayed; examples use API 2026-12-01.
Baseline: c8064ee95f1901f4f03bdcdb71729d9c8545dd82.
## Learn
Read all visible substantive lines 21–73 of 80, including request/response tables, curl and SDK examples and large-source caveat. Lines 32–35 require unchanged cursor and consistent filters/sort. No substantive media visible in text extraction; visual completeness not certified. Linked sources excluded.
## Distill
A persisted cursor alone is insufficient to establish that a resumed export continues the same query. Counterexample (synthetic): an interrupted grant ledger export saves only a cursor; after a configuration change, a restarted worker uses a new fiscal-period filter with the old cursor. Even if the request succeeds, the combined output cannot be certified as one query. Persist the original query context with the cursor in existing job checkpoint metadata, or restart from the beginning if context is missing or differs. No new business database required. This is a proposed application invariant, not a claim that Notion accepts mismatched cursors. Matching context does not guarantee snapshot isolation, unchanged records, access, or absence of result caps.
## Compare
Read six related files in full at baseline: API pagination (20261121-1739), large data sources AUTO-123, list views AUTO-132, page property AUTO-141 and AUTO-162, and pagination-template-envelope (20261213-1144). The first already covers changing filters between pages (E2); therefore this is NOT a new pagination rule. Candidate incremental contribution is interruption recovery and explicit missing-checkpoint-context rejection. Semantic overlap with E2 is substantial; independent reviewer should reject if not genuinely distinct. No global dedup claim.
## Offline checks
[{"saved":{"filter":"A","sort":"asc"},"current":{"filter":"A","sort":"asc"},"expected":true,"actual":true},{"saved":{"filter":"A","sort":"asc"},"current":{"filter":"B","sort":"asc"},"expected":false,"actual":false},{"saved":{"filter":"A","sort":"asc"},"current":{"filter":"A","sort":"desc"},"expected":false,"actual":false},{"saved":null,"current":{"filter":"A","sort":"asc"},"expected":false,"actual":false}]
4/4 passed for a simplified filter/sort equality guard only; not a complete checkpoint implementation or native API test.
## Next
Independent review of overlap with E2 and any historical checkpoint studies; if overlapping, retain as application note without credit. Move to a substantially different source next round. No Notion/TEST, permissions, deployment or cost changes.
