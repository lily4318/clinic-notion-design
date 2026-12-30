# Property list versus array-valued item — dispatch boundary
Trace: AUTO-20261230-1540-PROPERTY-LIST-VS-ARRAY
Canonical ID: https://developers.notion.com/reference/retrieve-a-page-property
Publisher: Notion Developers; accessed 2026-12-30; revision date not displayed; API version 2026-12-01.
Baseline: c94c288eb31902f0ffddd2054d8a3e77e392c2fe
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official endpoint, extracted lines 110–735 including request examples, error examples, narrative, parameters and visible response schema. Lines 586–594 distinguish single items (including files and multi_select) from paginated title, rich_text, people and relation; rollup has separate calculation metadata. Folded schema variants and visual completeness not verified.

## Distill
Array-valued data is not necessarily a paginated response. Synthetic counterexample: a reimbursement export applies a generic list collector to a files property because its value is an array, then looks for results/has_more at the root and silently emits no attachments. The same collector may correctly process a relation list, masking the defect in testing. Dispatch on the documented response object/type, not on whether the business value is plural. Preserve an empty array as a legitimate value only after validating the expected envelope; an unexpected envelope is unknown/error. No additional business fields or databases required. This is a design inference, not a native API test.

## Compare
Read AUTO-141, property-id-double-encoding, property-nested-next-url, property-access-restore-boundary; additionally fetched latest related property-item/list and pagination-envelope histories in this run: docs/notion/research/notion-deep-study-auto-20261121-2145-page-property-item.md; docs/notion/research/notion-deep-study-auto-20261122-1336-page-property-item.md; docs/notion/research/notion-deep-study-auto-20261123-0442-property-item-object-rollup.md; docs/notion/research/v2/events/auto-20261213-1144-pagination-template-envelope.md. Single-versus-list distinction is already known; proposed incremental counterexample is a plural value inside a single item being mistaken for a paginated envelope. Novelty not established globally; no slot claimed. If equivalent to prior response-shape cases, reject rather than count.

## Offline check
[{"input":{"object":"property_item","type":"files","files":[{"name":"synthetic.pdf"}]},"dispatch":"SINGLE"},{"input":{"object":"property_item","type":"multi_select","multi_select":[]},"dispatch":"SINGLE"},{"input":{"object":"list","results":[{"type":"relation"}],"has_more":true},"dispatch":"PAGINATED"},{"input":{"object":"unexpected","files":[]},"dispatch":"UNKNOWN"}]
Synthetic dispatch only; no live Notion calls.

## Next
Independent reviewer should compare existing envelope counterexamples and inspect folded schemas; reject if redundant. No formal/TEST, deployment, permissions, personal data or cost changes.
