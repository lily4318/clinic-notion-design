# Scrollbar styling is not a visibility guarantee
Trace: AUTO-20261220-1242-CUSTOM-BLOCK-SCROLLBAR-BOUNDARY
Canonical candidate: notion-custom-blocks:guides/appearance (existing source)
Source: https://developers.notion.com/custom-blocks/guides/appearance
Publisher: Notion; accessed 2026-12-20; author/update date not displayed.
Baseline: 3eabc05af6e4d57e34113621c3e9b07ca1f613bf
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, substantive returned lines 21–76 of 83, including tokens, preference changes, sizing and scrollbar CSS. Lines 69–76 distinguish token-based scrollbar styling from browser-controlled colors under forced colors/high contrast, and OS/browser control over scrollbar dimensions and visibility. Visual completeness not certified; linked pages not counted.

## Distill
A scrollbar stylesheet cannot guarantee a permanently visible scrollbar. Synthetic counterexample: a grant review list has a fixed-height internal scroll area and relies solely on a visible colored scrollbar to signal additional rows. A browser/OS configuration hides the scrollbar, so the visual cue disappears although additional rows remain. Prefer an explicit overflow cue derived from existing rendered content when needed, without storing a new business field or creating a database. Do not override forced-color behavior merely to preserve branding. This is a design inference; the source does not guarantee a specific browser hides scrollbars, nor prove keyboard accessibility or actual rendering.

## Compare
Read relevant historical files at latest baseline: docs/notion/research/v2/events/auto-20261219-0840-custom-block-height-scope.md; docs/notion/research/v2/events/auto-20261220-0035-custom-block-instance-height.md; docs/notion/research/v2/events/auto-20261220-0141-custom-block-canvas-preferences.md. Shared-instance height and canvas palette redraw are existing knowledge; the proposed difference is the independence of scroll affordance from stylesheet color and OS visibility. Local filename and text screening only; global semantic dedup and independent acceptance pending. Existing canonical source, no slot claimed.

## Next
Independently check whether the overflow affordance counterexample overlaps existing accessibility knowledge; verify visual completeness and browser behavior in an authorized isolated setting if needed. No native test claimed. No Notion/TEST, deployment, permissions, private data, secrets or cost changes.
