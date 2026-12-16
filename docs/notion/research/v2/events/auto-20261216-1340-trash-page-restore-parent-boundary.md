# Trash a page — restore boundary for workspace parents
Trace: AUTO-20261216-1340-TRASH-PAGE-RESTORE-PARENT
Canonical candidate: notion-developers:reference/trash-page
Source: https://developers.notion.com/reference/trash-page
Publisher: Notion; individual author and publication/update date not displayed; accessed 2026-12-16.
Baseline: 34122f00b0661c329de76d509655a9e312ec2e96
State: PARTIAL; slot: null; formal rounds: 0.

## Original reading
Read extracted substantive lines 112–203 of 210, including both cURL and JavaScript examples, response excerpt, version migration note, restore exception and linked error references. Examples use API version 2026-12-01. Visual completeness not independently verified; linked pages are separate sources. No live API calls.

## Distillation
Lines 116–119 distinguish trash from permanent deletion and identify in_trash as the current parameter; archived alias removed in 2026-03-11. Lines 172–174 establish a narrower recovery boundary: top-level non-teamspace pages cannot be restored by API (400 validation_error), whereas top-level teamspace pages can be restored despite also reporting workspace parent. Thus parent.type alone cannot establish API recoverability.

Candidate counterexample: a synthetic backend maintenance planner treats every workspace-parent page as API-restorable before replacing an obsolete instruction page. Two pages have identical parent type but one is outside a teamspace. Its recovery route fails even though the other is supported. Do not assume trash is a universally reversible API operation. When recovery is required, distinguish verified teamspace context from unknown; for the documented unsupported case use the app recovery route with authorized human intervention. This is a design inference, not a live test or authorization to trash anything. Nested pages and permission failures are outside this specific distinction; supported does not guarantee successful restoration.

## Historical comparison
Read AUTO-158 delete-block-trash-semantics: covers nonpermanent deletion, generic restoration, permissions and dependency checks, but not the top-level teamspace distinction. AUTO-166 query-data-source-cap-and-archive covers query visibility, not recovery eligibility. Versioning event auto-20261211-0440 and manual-20261209-1107 concern URL identity and beta revision, not this exception. Generic trash and version migration are not claimed as new. Additional filename-targeted comparison: docs/notion/research/notion-deep-study-auto-20261123-1343-update-page-array-replacement.md; docs/notion/research/notion-deep-study-auto-20261123-2136-move-page-parent-type.md; docs/notion/research/notion-deep-study-auto-20261124-0142-update-page-markdown.md. Global semantic dedup and independent review pending.

## Next
Independent reviewer should verify the restore exception, check historical page lifecycle aliases and visual completeness; no slot assignment until full criteria met. Research only, no Notion changes, permissions, deployment or fees.
