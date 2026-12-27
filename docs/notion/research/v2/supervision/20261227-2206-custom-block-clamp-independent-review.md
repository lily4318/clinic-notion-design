# Independent review — Custom Block query clamp
Date: 2026-12-27
Target: events/auto-20261219-0740-custom-block-query-clamp.md
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries (Notion Docs; publication date not displayed; retrieved 2026-12-27).
Baseline: cd9e7b995ea3ac100b92d4e17f6f8172243391de
State: PARTIAL; slot: null; formal credit: 0.
Read returned source text from API declarations through grants and related APIs, including filters, property support and snapshot semantics. Visual completeness not certified.
Independent finding: the original event correctly distinguishes requested-limit clamping from actual truncation. The official example has 50 matches despite a request above the 999 cap. A separate boundary is that error snapshots retain previously loaded rows for the current binding; therefore a previously complete result is not evidence of current completeness after an error.
Synthetic counterexample: a ledger initially has 50 matching rows, success and hasMore=false; after a query error the UI still receives 50 retained rows. A dashboard that checks only hasMore or row count incorrectly labels stale totals current. Require success before reporting current matching-row completeness; label retained rows stale on error. A binding change clears old rows. This is a design inference, not a native test.
Local dedup: target already covers clamp and success/hasMore, and filenames reveal a separate existing stale-error event (auto-20261219-1040-custom-block-query-stale-error.md); the additional boundary is therefore not claimed novel. No matching supervision filename for clamp was found, but semantic review coverage and global dedup remain unproven. Do not award R1 or create another event for this same claim.
Next: compare stale-error event and existing review content before any further work on this canonical source; prioritize a different unresolved source if already covered.
No Notion operations, deployment, permissions, or costs.