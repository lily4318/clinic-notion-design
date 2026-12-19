# Custom block inline height — shared instance versus viewer preference
Trace: AUTO-20261219-0840-CUSTOM-BLOCK-HEIGHT-SCOPE
Canonical candidate: notion-custom-blocks:guides/appearance
Source: https://developers.notion.com/custom-blocks/guides/appearance
Publisher: Notion; accessed 2026-12-19 Taiwan; author/publication/update date not displayed.
Baseline: 3546c80083044c815ad81773bd1884e90bec60da
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened original Appearance guide, all returned substantive lines 21–76 of 83, covering design tokens, theme/contrast hooks, inline/full-screen sizing and scrollbar behavior. Line 68 describes persisted inline height shared by viewers of one instance, independent sizing of other instances and Fit content clearing the override. Line 50 gives automatic height bounds of 100–10000 pixels. No substantive media surfaced in text extraction; visual completeness not certified. Linked API pages not counted.

## Distill
An editor's inline resize is instance-level shared presentation state, not a personal viewer preference or a global setting for every instance of the block. Synthetic counterexample: two reviewers use the same grant summary custom block; one editor shrinks it expecting only their own screen to change, but the other reviewer inherits the saved height. A second instance of the same block retains its own sizing. Prefer content-driven height or bounded internal scrolling for long lists; use Fit content to remove the manual override when appropriate. No new business database or per-user height property needed unless a separate personal preference feature is actually required. This concerns inline custom blocks, not database record layouts, full-screen sizing, access control or native linked views. No native test performed.

## Compare
Read full auto-20261218-1742-page-layout-scope, auto-20261219-0640-layout-reset-schema and auto-20261219-0740-custom-block-query-clamp. General shared presentation scope and data/presentation separation overlap; the instance-specific persisted resize and reset behavior is the candidate distinction. Latest tree filename screening for appearance/custom block/resize/layout/scroll/height found only these related events, no directly named same-source event. No global semantic dedup, source alias certification or independent acceptance. No slot assigned.

## Next
Independent review of source completeness and overlap with personal/shared view settings; reject if the instance-level distinction adds no substantive knowledge. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
