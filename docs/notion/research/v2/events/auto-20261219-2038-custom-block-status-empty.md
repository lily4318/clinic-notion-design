# Custom block status exclusion includes unset rows
Trace: AUTO-20261219-2038-CUSTOM-BLOCK-STATUS-EMPTY
Canonical candidate: notion-custom-blocks:data-source-queries (existing source; alias pending).
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries
Publisher: Notion; author and update date not displayed; accessed 2026-12-19.
Baseline: 69faa836e960c5e4f83ac0c675aac42d413caab2
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Fresh official search retrieval returned substantive sections API, subscription, query options, row limits, filters, sorts, property support, date values, grants and related APIs, including tables and code. Focus: Option filters table explicitly retains empty Status rows under groupDoesNotEqual; groupEquals accepts one to five stored group names. Visual completeness not verified; no claim of independent complete reading.

## Distill
A grant queue excluding Complete may count unclassified applications as active. Positive selection of To-do and In progress avoids that mistake when these are the intended categories. Preserve existing Status property and show unclassified cases separately only if operationally necessary. If the business definition is all not-completed cases including unclassified, exclusion is appropriate. This is SDK filter semantics, not a claim about REST API, permissions or actual workspace defects.

## Compare
Read latest full related files: docs/notion/research/notion-deep-study-auto-20261122-1242-filter-data-source-entries.md; docs/notion/research/v2/events/auto-20261217-2341-upgrade-status-group.md; docs/notion/research/v2/events/auto-20261218-0040-status-rollup-localized-group.md. Prior upgrade-status-group covers option/group collisions and migration; status-rollup-localized-group covers localized names and target-schema validation. Existing generic empty/error distinctions are not new. Candidate distinction is inclusion of unset rows by negative group predicate versus explicit active group membership. Global semantic dedup and independent acceptance pending.

## Offline synthetic check
Rows A To-do, B In progress, C Complete, D unset. Negative selection: ["A","B","D"]; positive selection: ["A","B"]. Expected A,B,D versus A,B: PASS. This models documented semantics only, not native SDK execution.

## Next
Independent review of overlap with historical filter null semantics and source completeness; if redundant, do not allocate a slot. Switch to a distinct readable source next rather than accumulating same-source candidates. No Notion/TEST, deployment, permissions, personal data or cost changes.
