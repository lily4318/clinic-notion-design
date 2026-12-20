# Custom block relation target — unique binding ambiguity
Trace: AUTO-20261220-0842-CUSTOM-BLOCK-RELATION-TARGET-AMBIGUITY
Canonical candidate: notion-custom-blocks:reference/data-sources
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; author/update date not displayed; accessed 2026-12-20.
Baseline: f2526c528254b33a78b10ef5ed8b993785202d12
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Switched from Data source queries after reading its original and finding timeout recovery and duplicate subscription prevention already in auto-20261219-1040-custom-block-query-stale-error.md. Read Data sources original lines 21–260 of 267, including API types, binding states, metadata, row references, mutation example, grant table and schemas. Visual completeness not independently verified. Lines 242–246: relation target resolution needs a unique readable binding; unresolved may mean loading, inaccessible or no unique binding. Source subscription can deliver updated definitions.

## Distill
Synthetic grant ledger: two declared source keys resolve to the same related source. A relation can have a page ID yet its target metadata may be unresolved because no unique binding exists. A renderer that picks the first manifest key or treats unresolved as an empty relation risks wrong mapping or missing linked information. Preserve relation identity and unresolved state separately; use the SDK-resolved target key when available, follow metadata changes, and avoid adding a duplicate database to fix an ambiguous binding. Do not infer the actual cause from unresolved alone. This is custom-block SDK metadata resolution, not REST relation omission, permission changes or proof that a particular duplicate-binding configuration always yields unresolved.

## Compare
Read full AUTO-145 and AUTO-164 retrieve-data-source-schema-permissions and auto-20261219-1040-custom-block-query-stale-error; prior studies cover omitted relation schema under access restrictions and stale query rows, not the explicit unique-binding requirement. General missing-versus-unavailable distinction overlaps and is not new. Candidate distinction is ambiguous target-key resolution despite a relation value. Filename screening for relation/binding/data-source candidates only; global semantic dedup and independent acceptance pending. No slot assigned.

## Next
Independent review of relation target ambiguity against historical binding and relation studies; verify visual completeness and source aliases. No native test performed. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
