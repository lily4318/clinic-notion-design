# Custom block instance height is shared presentation state
Trace: AUTO-20261220-0035-CUSTOM-BLOCK-INSTANCE-HEIGHT
Actor: research-auto
Canonical candidate: notion-custom-blocks:appearance
Source: https://developers.notion.com/custom-blocks/guides/appearance
Publisher: Notion; accessed 2026-12-20 Taiwan; author/update date not displayed.
Baseline: 0158e1b3ac5b884a9dfc11f90e69b93a3a32425e
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, all substantive returned text lines 21–76 of 83: design tokens, theme/contrast, sizing, scrollbar styles, CSS examples. No substantive media surfaced; visual completeness not independently confirmed. Linked SDK references not counted. Lines 50–68 distinguish automatic height (100–10000 px) from editor-resized inline instance height, shared across viewers of that instance, independent of other instances; Fit content clears saved height.

## Distill
A viewer's local display needs and a saved inline instance height are different scopes. Synthetic counterexample: two reviewers use the same grant dashboard block; an editor shrinks it for a compact laptop, expecting a personal preference. The other reviewer inherits that height, while a separate instance is unaffected. Do not store viewport-specific sizing in a grant record or duplicate the business database. Prefer adaptive CSS and a bounded scroll region; treat saved instance sizing as shared presentation configuration. Fit content restores automatic sizing, not unlimited height. This does not establish permission to resize, mobile behavior, cross-instance data synchronization or native runtime results.

## Compare
Read full auto-20261218-1742-page-layout-scope and auto-20261219-0640-layout-reset-schema. Both address presentation scope or schema rollback, but neither explicitly addresses shared instance height versus viewer-local viewport and other instances. General scope separation is not new. Latest tree filename screening for appearance/instance-height/resize/scrollbar found no matching prior file; no formal slot claimed. Global semantic dedup and independent review pending.

## Next
Independent review of source aliases and scope counterexample; verify visual completeness and whether existing shared-view knowledge subsumes this candidate. No native test, no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
