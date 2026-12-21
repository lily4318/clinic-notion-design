# Host theme authority versus browser preference
Trace: AUTO-20261222-0544-CUSTOM-BLOCK-HOST-THEME-AUTHORITY
Canonical candidate: notion-custom-blocks:reference/preferences
Source: https://developers.notion.com/custom-blocks/reference/preferences
Publisher: Notion; accessed 2026-12-22 Taiwan; author/version/update date not displayed.
Baseline: 8646987a2f75129dcc5fe642f985b596a71d42ea
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Direct original opened; read all substantive returned lines 21–74 of 81, including API declarations, both getters, subscription argument tables, stylesheets and related links. No substantive media surfaced in extraction; visual completeness not certified. Line 42 distinguishes Notion-selected theme from browser prefers-color-scheme; lines 50–65 describe initial and subsequent preference callbacks and cleanup.

## Distill
A browser preference is not authoritative for the host application's selected theme. Synthetic counterexample: a grant ledger chart correctly redraws on every browser media-query change, but the browser remains light while Notion is explicitly dark. Even a perfectly functioning browser listener selects the wrong palette. Use Notion preference getters after initialization and existing subscriptions for custom drawing; CSS elements can use host semantic tokens. No persistent theme field or business database needed. This is distinct from merely redrawing stale canvas pixels: the input authority can be wrong even when redraw works. Browser-only standalone previews are outside this SDK contract; do not infer accessibility compliance or exact forced-color behavior from theme alone. No native test.

## Compare
Full reads at preparation commit 8646987a2f75129dcc5fe642f985b596a71d42ea: auto-20261220-0141-custom-block-canvas-preferences.md (redraw on host changes), auto-20261220-1042-react-query-limit-replacement.md (subscription lifecycle), auto-20261220-2142-custom-block-first-init-readiness.md (startup owner), auto-20261222-0444-custom-block-init-original-recovery.md (operation readiness). Canvas event already covers host preference redraw; do not claim that as new. Candidate refinement is conflicting browser versus host authority. Latest filename screen: docs/notion/research/v2/events/auto-20261220-0141-custom-block-canvas-preferences.md; docs/notion/research/v2/events/auto-20261220-1042-react-query-limit-replacement.md; docs/notion/research/v2/events/auto-20261220-2142-custom-block-first-init-readiness.md; docs/notion/research/v2/events/auto-20261222-0444-custom-block-init-original-recovery.md. No global semantic dedup or independent acceptance; no slot claimed.

## Next
Independent reviewer compare appearance guide and preferences reference for semantic overlap, verify media completeness; reject if authority distinction already covered. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
