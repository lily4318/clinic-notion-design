# Custom block query — options mutation does not reconfigure query
Trace: AUTO-20261222-0041-CUSTOM-BLOCK-QUERY-OPTIONS-SNAPSHOT
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries
Publisher: Notion; accessed 2026-12-22 Taiwan; author/version/update date not displayed.
Baseline: b737df1e866e23de0f1de81a5bdf026e7979206c
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Directly opened official original, 312 lines, read substantive lines 21–305 including declarations, subscription lifecycle, filter/operator tables, limits, property support and grants. Visual completeness not certified. Line 70 states that changing the options object after query construction does not alter the query. Lines 80–83 distinguish subscription snapshots and recovery; line 109 links React lifecycle. Initial error-source direct URL failed; switched to readable query source.

## Distill
Synthetic grant ledger: create a query with year A filter, then mutate the original options object to year B and subscribe to the already constructed query. The UI label can show B while the query still selects A. Construct a new query with B options and replace the old subscription, or use the existing React hook with a newly constructed query. No duplicate business database or persisted filter field is necessary. This is the SDK query construction contract, not a claim about every JavaScript object or REST API. Query replacement does not guarantee access or complete matching rows. No native test.

## Compare
Read four historical events in full: auto-20261219-1040-custom-block-query-stale-error, auto-20261220-1042-react-query-limit-replacement, auto-20261220-1442-custom-block-row-reference-rebinding, auto-20261219-0740-custom-block-query-clamp. React event covers semantic reuse and limit changes, not mutation of options after construction; stale-error covers retained rows, rebinding covers saved row scope, clamp covers truncation. Latest tree screened 14 related paths and custom-block/query React event texts for options mutation; no matching phrase found. Same canonical source already studied; no slot claimed. Global semantic dedup and independent acceptance pending.

## Next
Independent review of novelty versus React query lifecycle and full source visual completeness; reject if overlapping. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
