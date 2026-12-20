# Custom block row reference — current binding scope
Trace: AUTO-20261220-1442-CUSTOM-BLOCK-ROW-REFERENCE-REBINDING
Canonical candidate: notion-custom-blocks:reference/data-sources
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; author, SDK version and update date not displayed; accessed 2026-12-20.
Baseline: b4167f9e4058f04a5124c841d8cfabfd5d66c209
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Read returned original lines 21–260 of 267: API declarations, binding states, metadata, row references, write example, grants, schemas and related APIs. Visual completeness not independently verified. Lines 179–197 establish that a saved query row reference requires both page identity and source key; the read is scoped to the source currently associated with that key. An out-of-scope page produces page_unavailable. Other binding failures have separate codes. The manifest alone does not identify the resolved source (76–78).

## Distill
Synthetic grant ledger: a block initially binds its cases key to year A, saves a row reference, then the user binds cases to year B. The original row still exists in year A. Reopening the saved reference can fail even though the row was not deleted. A cleanup routine that interprets this error as deletion could discard a valid pending review reference. Keep the existing page ID and key, classify the read as unavailable in current scope, and do not infer deletion or silently substitute another row. Re-select a valid row through the current binding when needed. No additional business database is justified. This is a read-scope contract, not a guarantee about REST API deletion or write behavior.

## Compare
Read auto-20261219-0740-custom-block-query-clamp.md, auto-20261219-1040-custom-block-query-stale-error.md, auto-20261220-0842-custom-block-relation-target-ambiguity.md at the latest baseline. The same-source relation study covers ambiguous target resolution, not a previously valid saved row reference after rebinding. Query studies cover snapshot limits and stale results. General unavailable-versus-empty distinctions overlap and are not new. Filename screening and local comparison only; global semantic dedup and independent acceptance pending. No slot claimed.

## Offline counterexample
Logical cases (not SDK execution): A→A with existing row: eligible for read, subject to access; A→B with row only in A: out of scope, not evidence of deletion; unbound key: binding failure, not evidence of deletion. No native test performed.

## Next
Independent review of saved-reference scope against historical page identity and access-error studies; verify visual completeness and aliases. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
