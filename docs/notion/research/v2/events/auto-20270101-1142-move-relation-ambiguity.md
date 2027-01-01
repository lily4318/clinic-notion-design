# Move page — relation mapping ambiguity
Trace: AUTO-20270101-1142-MOVE-RELATION-AMBIGUITY
Canonical: notion-api:move-page (existing source); slot: null; State: PARTIAL; formal rounds: 0.
Source: https://developers.notion.com/reference/move-page ; Notion; accessed 2027-01-01; update date not shown; API version 2026-12-01.
Baseline: ce8a5e096f7e09324f7b677aed72782fe361a4bd

## Learn and distill
Read extracted lines 110–839 including request examples, errors, authentication, parent constraints, missing_properties, response schema. Interactive schema expansion and visual completeness not certified. Lines 694–696 and 801–810 specify relation transfer requires exactly one destination relation matching name and target data source, and both sides one-way. This is stronger than checking names or targets alone. Neither add nor omit guarantees transfer of ambiguous relations.
New candidate counterexample: a destination has two one-way relations with the same name and target (synthetic hypothetical schema, UI feasibility unverified), so a name+target matcher cannot safely choose. Even if one is removed, a two-way source relation still fails the documented matching criterion. A migration planner must reject ambiguous mapping rather than select first match; distinguish eligibility from actual value transfer. For ordinary linked views no move or extra database is necessary. Do not infer data loss from unmatched values; they may remain on the page. No live calls.

## Compare
Read three complete historical records: docs/notion/research/notion-deep-study-auto-20261123-2136-move-page-parent-type.md; docs/notion/research/v2/events/auto-20261216-1442-move-page-missing-properties.md; docs/notion/research/v2/supervision/auto-20261231-0810-move-page-missing-properties-review.md. AUTO-157 already covers parent type and business relation checks; Dec 16 event already states relation criterion and schema expansion, Dec 31 review mentions ambiguous relation and response evidence. This candidate is a narrower executable negative test of cardinality and direction, not a claim of new source or new underlying contract. Semantic overlap risk remains substantial; independent reviewer must decide whether the test adds distinct value. No slot occupied or claimed; global dedup incomplete.

## Offline test
Executed synthetic predicate for documented eligibility only, not Notion behavior: [{"matches":1,"sourceOneWay":true,"destOneWay":true,"expected":true,"actual":true},{"matches":2,"sourceOneWay":true,"destOneWay":true,"expected":false,"actual":false},{"matches":1,"sourceOneWay":false,"destOneWay":true,"expected":false,"actual":false},{"matches":0,"sourceOneWay":true,"destOneWay":true,"expected":false,"actual":false}]. 4/4 expected. Duplicate-name schema feasibility not established; two-way case independently tests direction. 

## Next
Independent reviewer assess overlap with Dec 31 ambiguous-relation example; reject novelty if equivalent. Verify feasibility of duplicate names from public docs, without live workspace changes. No Notion/TEST, permissions, deployment, personal data or cost changes.
