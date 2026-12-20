# React query subscription — semantic reuse and limit replacement
Trace: AUTO-20261220-1042-REACT-QUERY-LIMIT-REPLACEMENT
Canonical candidate: notion-custom-blocks:reference/react
Source: https://developers.notion.com/custom-blocks/reference/react
Publisher: Notion; accessed 2026-12-20 Taiwan; author/update/version not displayed.
Baseline: 5c2ff0da9d554b834e47f3e10e6cd23a553b4b56
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened official original, read substantive returned lines 21–202 of 209: API declarations, initialization, context, data and profile hooks, appearance, grants and related APIs. Visual completeness not certified. Lines 141–150 specify semantic query reuse, replacement on query or limit changes, and cleanup on unmount. Lines 183–188 specify appearance-triggered renders. Linked pages not counted.

## Distill
A rerender is not itself a reason to recreate a subscription. Conversely a change only to the row limit requires replacement even when the filter remains identical. Synthetic counterexample: a grant ledger toggles from 20 to 50 visible rows; a custom wrapper caches subscriptions by filter alone, leaving the original limit active. A theme change then triggers an unrelated rerender; a wrapper keyed by object identity unnecessarily restarts the query. Prefer the SDK hook's existing lifecycle rather than adding a manual cache or business database. This contract concerns the React hook, not arbitrary SDK subscribe calls, cross-component sharing, or exact internal equivalence algorithms.

## Compare
Read full historical auto-20261219-0740-custom-block-query-clamp.md, auto-20261219-1040-custom-block-query-stale-error.md, auto-20261216-1840-webhook-subscription-evolution.md and auto-20261220-0141-custom-block-canvas-preferences.md. Clamp event already covers changing limit replacing a snapshot; stale-error covers avoiding duplicate subscriptions on timeout; canvas covers appearance invalidation. Do not claim those as new. Candidate distinction is semantic reuse across rerenders versus replacement on limit-only change, specifically avoiding a redundant React wrapper. Latest tree screened query/subscription/react filenames; no global semantic dedup or independent review. No native or offline execution claimed.

## Next
Independent review of React-specific novelty versus clamp and stale-error events; verify visual completeness and source aliases before assigning any slot. No Notion/TEST, deployment, permission, private data or cost changes.
