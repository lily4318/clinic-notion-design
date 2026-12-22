# Custom block relation exclusion — unassigned rows
Trace: AUTO-20261222-1740-CUSTOM-BLOCK-RELATION-EXCLUSION-EMPTY
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: 36072f949bdc551450d1ab1a3fc196cadc4f0f3d
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Direct original opened (312 extracted lines). Read lines 21–229 including query lifecycle, limits, filter and sort declarations; search extraction also supplied property support, dates and grants. Remaining line-by-line and visual completeness not certified. Evidence lines 124, 131, 160–161, 180: relation exclusion includes unassigned rows; nonempty is supported; separate conditions combine with AND.

## Distill
Synthetic grant ledger: selecting records assigned to periods other than A by excluding A alone includes unassigned records. Combine relation doesNotContain(A) and isNotEmpty(true) as separate conditions in an and group. This is not equivalent to having at least one other period if multiple assignments are allowed: a row linked to A and B is excluded. Clarify whether the business rule means exclusively outside A or any other period. Use existing relation; no redundant classification field. Applies to SDK query semantics, not authorization or proof of native view behavior.

## Compare
Read full AUTO-125 filter-data-source-entries (REST identity, date, rollup and pagination), custom-block-relation-target-ambiguity (binding resolution), formula-variable-filter-target (automation targeting), custom-block-rollup-query-boundary (unsupported sort and incomplete population). These do not establish this exact exclusion/empty/multiple-assignment distinction. Prior conversation candidate was not persisted; filename screening latest tree found no exact exclusion event. Global semantic dedup and independent acceptance pending; no slot claimed.

## Offline model
[{"relations":[],"excludeA":true,"exclusiveOther":false,"anyOther":false},{"relations":["A"],"excludeA":false,"exclusiveOther":false,"anyOther":false},{"relations":["B"],"excludeA":true,"exclusiveOther":true,"anyOther":true},{"relations":["A","B"],"excludeA":false,"exclusiveOther":false,"anyOther":true},{"relations":["B","C"],"excludeA":true,"exclusiveOther":true,"anyOther":true}]
Computed synthetic predicate outputs only, not native SDK execution.

## Next
Independent review against historical relation and negative-filter studies; complete remaining original and visual verification. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
