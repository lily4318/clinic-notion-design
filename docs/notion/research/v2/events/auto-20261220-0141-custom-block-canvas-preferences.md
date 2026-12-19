# Canvas chart palette must react to viewer preferences
Trace: AUTO-20261220-0141-CUSTOM-BLOCK-CANVAS-PREFERENCES
Canonical candidate: notion-custom-blocks:guides/appearance (alias notion-custom-blocks:appearance)
Source: https://developers.notion.com/custom-blocks/guides/appearance
Publisher: Notion; accessed 2026-12-20 Taiwan; author/update date not displayed.
Baseline: a5440b2a06737109da4103450fad047fcb789119
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened original, all substantive returned lines 21–76 of 83: tokens, theme/contrast, sizing, scrollbar rules and CSS examples. Lines 27–47 distinguish CSS token styling from canvas drawing, which needs explicit preference reads and redraws when theme or contrast changes. Lines 69–76 identify browser-controlled scrollbar colors in forced colors. Visual completeness not certified; linked references not counted.

## Distill
A CSS-token-aware container does not automatically recolor pixels already drawn on canvas. Counterexample: a grant balance chart draws a light-mode palette once; a viewer switches to dark or high contrast while the surrounding UI updates, leaving the chart stale. Use existing viewer preferences and redraw on either change; no business database or stored per-user theme field needed. CSS-only elements may use paired tokens instead. This does not prove any palette meets accessibility contrast ratios or that a particular chart library fails; native behavior not tested.

## Compare
Read latest matching historical files in full: docs/notion/research/v2/events/auto-20261219-0840-custom-block-height-scope.md; docs/notion/research/v2/events/auto-20261220-0035-custom-block-instance-height.md. The two height events describe essentially the same shared-instance resize counterexample despite different canonical aliases; do not count either twice. This event addresses viewer-local rendering invalidation, not height persistence. Global semantic dedup and independent review pending.

## Offline illustrative test
[{"theme":"light","contrast":"normal","staticPalette":"light-normal","expected":"light-normal"},{"theme":"dark","contrast":"normal","staticPalette":"light-normal","expected":"dark-normal"},{"theme":"dark","contrast":"high","staticPalette":"light-normal","expected":"dark-high"}]
A fixed palette matches only the initial state (1/3); deriving the palette key from both preferences matches all three by construction. This is a state-model illustration, not a browser or SDK test.

## Next
Independent review of theme/contrast novelty and source aliases; reject duplicate height candidate, verify visual completeness and historical coverage. No Notion/TEST, deployment, permissions, private data, secrets or cost changes.
