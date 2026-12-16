# Synced block — shared identity and update boundary
Trace: AUTO-20261216-1238-SYNCED-BLOCK-UPDATE-BOUNDARY
Canonical candidate: notion-api:reference/block (section synced-block; not a separate unique source).
Source: https://developers.notion.com/reference/block#synced-block
Publisher: Notion; accessed 2026-12-16; publication date and API version not established for this section.
Baseline: 3b59e9a5015771b7209cab298acb7771ce31adb5
State: PARTIAL; slot: null; formal increment: 0.

## Evidence and distillation
Read official extracted lines 1116–1176 (original and duplicate tables and JSON examples), plus 128–200 (general keys and child support). The full 1605-line document and visual completeness were not checked. Original has synced_from=null; duplicate points to original via block_id; original children are mirrored. The section explicitly excludes updating synced block content through the API. Do not infer from generic update capability that this type supports content updates. Exact behavior of separately addressing descendant blocks, unsyncing, and permissions remains untested.

## Concrete counterexample and minimum sufficient design
A synthetic multi-period grant workspace shows a common current instruction on two period pages using synced duplicates. An automation assumes each duplicate is independently editable and plans to freeze the first period's instructions while updating the second via generic block PATCH. Shared origin defeats the independence assumption; the documented synced-content update limitation also defeats the assumed write contract. For shared current guidance use one canonical source and references; for genuinely required period-specific historical decisions retain the existing authoritative period record, not another redundant database. Distinguish occurrence identity from shared content identity in inventories; do not collapse page placements when deduplicating shared content. Do not infer actual API error codes or descendant write behavior. This is a design counterexample, not an observed production defect.

## Comparison
Read AUTO-117 and AUTO-159 (already cover synced-tree omission/duplication), AUTO-118 and AUTO-150 (append and write boundaries), AUTO-111 and AUTO-127 (typed retrieval), AUTO-156 (generic update replacement and children boundary). Do not claim generic traversal, deduplication or update-field replacement as new. Candidate delta is the combined requirement for independent historical snapshots versus shared current guidance, with the explicit synced-content update restriction. Filename checks found no synced-specific event or occupied named slot; target absent at latest inspected main. Global semantic dedup and independent acceptance pending; no R1 assignment.

## Next
Independent reviewer checks full historical aliases and original source, especially prior shared-content/versioning examples. Verify exact descendant update contract separately using public documentation; no live Notion operation authorized. GitHub research only; no formal/TEST, deployment, permissions, personal data or costs.
