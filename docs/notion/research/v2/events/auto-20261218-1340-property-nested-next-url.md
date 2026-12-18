# Page property pagination — nested continuation field
Trace: AUTO-20261218-1340-PROPERTY-NESTED-NEXT-URL
Canonical candidate: notion-developers:reference/retrieve-a-page-property (existing source, aliases AUTO-141 and AUTO-162).
Source: Notion Docs, https://developers.notion.com/reference/retrieve-a-page-property ; accessed 2026-12-18; publication date not displayed; API 2026-12-01.
Baseline: 380dcbd53049d7f110b0d9fca61af02ea484707f
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Read visible lines 110–736 of 741, including SDK examples, errors, endpoint narrative, parameters and visible response schema. Lines 583–594 distinguish single objects and lists; continuation URL is inside property_item, while has_more and next_cursor govern traversal. Folded response variants and visual completeness not verified.

## Distill
Synthetic counterexample: a generic URL-following export reads a grant relation list with has_more=true and a nested continuation URL but no root next_url. It incorrectly certifies completion because the root URL is absent. Use the documented cursor and has_more contract for this endpoint; if continuation is missing while has_more is true, report incomplete rather than zero or complete. No extra business database. This is an adapter-level hypothesis, not a new general pagination rule, and does not establish snapshot consistency or actual API behavior.

## Compare
Read AUTO-141, AUTO-162 and pagination-resume-context in full; additional related files retrieved at current baseline: docs/notion/research/notion-deep-study-auto-20261121-2145-page-property-item.md; docs/notion/research/notion-deep-study-auto-20261122-1336-page-property-item.md; docs/notion/research/notion-deep-study-auto-20261123-0442-property-item-object-rollup.md; docs/notion/research/notion-deep-study-auto-20261123-0541-retrieve-page-property-pagination.md; docs/notion/research/notion-deep-study-auto-20261124-0238-page-property-pagination.md; docs/notion/research/v2/events/auto-20261213-1144-pagination-template-envelope.md; docs/notion/research/v2/events/auto-20261217-1944-pagination-resume-context.md; docs/notion/research/v2/supervision/20261217-pagination-resume-e2-review.md. Earlier work already covers premature termination, rollup completeness and cursor context; do not count those as new. Candidate distinction is the nested URL field and a root-only adapter. Local overlap evidence: docs/notion/research/notion-deep-study-auto-20261123-0442-property-item-object-rollup.md: 3. 分頁 metadata 位於 property_item 下，next_url 不是頂層欄位；以 has_more/next_cursor 讀完。游標視為不透明字串。 Global semantic dedup and independent review pending; reject if equivalent to existing envelope counterexample.

## Offline checks
[{"input":{"has_more":true,"property_item":{"next_url":"synthetic"},"next_cursor":"c"},"result":"CONTINUE"},{"input":{"has_more":false,"property_item":{}},"result":"COMPLETE"},{"input":{"has_more":true,"property_item":{}},"result":"INCOMPLETE"}]
These are synthetic branch evaluations only, not native API tests.

## Next
Independent reviewer should compare envelope and premature termination studies and reject semantic duplicates; inspect folded variants before full-text credit. No Notion/TEST, permissions, deployment or cost changes.
