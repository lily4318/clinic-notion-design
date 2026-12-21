# Database export — view selection is not all-view coverage
Trace: AUTO-20261221-1643-EXPORT-VIEW-SCOPE
Canonical candidate: notion-help:export-your-content
Source: https://www.notion.com/help/export-your-content
Publisher: Notion Help; accessed 2026-12-21; publication/update date not displayed.
Baseline: 166f9a0d8f9231ba949f8a7def36495d8d8faca6
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, 400 lines; read substantive text L84–305 including FAQ. L294–295 limits database export selection to current or default view, not all views in one operation. Linked screenshots not visually inspected; no native export performed.

## Distill
A correct file format does not establish the requested coverage. Synthetic counterexample: one backend has grant periods A and B; current review view contains A only, default view may also be filtered. An administrator exports the current view for an all-period handoff and accepts the readable CSV without checking whether B is represented. The source establishes the view selection restriction, not exact row serialization or whether personal filters are honored. The omission is a hypothesis to test, not a confirmed native behavior. Compare expected period/record coverage with actual artifact; use an existing appropriate view if sufficient, rather than duplicate databases. If requirement is preservation of every view configuration rather than row coverage, even an all-row CSV cannot establish that requirement. Do not infer API behavior or access rights from UI export.

## Compare
Read latest full contents of docs/notion/research/notion-deep-study-auto-20261121-1642-csv-import.md; docs/notion/research/notion-deep-study-auto-20261122-2042-view-filter-personal-vs-shared.md; docs/notion/research/v2/events/auto-20261221-1344-export-pdf-format-fallback.md. CSV import concerns restoration and duplicate rows; personal/shared view filters concern visibility and saved configuration; PDF fallback concerns artifact format. Do not claim these general mechanisms as new. Candidate delta is export selector limitation and distinction between record coverage and view configuration coverage. Local comparison only; global semantic dedup and independent acceptance pending. Same canonical source as PDF fallback; no slot claimed or duplicate formal credit.

## Next
Independent review of novelty and screenshots; native test only if separately authorized. Proposed synthetic checks: A-only artifact fails expected A+B coverage; A+B artifact satisfies period coverage only; A+B artifact without view definitions does not establish view configuration preservation. No native tests executed. No Notion/TEST, deployment, permissions, personal data or cost changes.
