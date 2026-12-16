# Freeze column — preserve row identity without redundant schema
Trace: AUTO-20261217-0543-FREEZE-COLUMN-IDENTITY
Canonical candidate: notion-help:views-filters-and-sorts (existing source)
Source: https://www.notion.com/help/views-filters-and-sorts
Publisher: Notion; accessed 2026-12-17; author/update date not verified.
Baseline: 5d890d94294aeaea9fc4830b43379677feb7d197
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Reopened official original and read substantive text from layouts through Freeze column (search extraction and opened page, lines 82–290 plus search-extracted final search/freeze sections). Freeze column section documents keeping a column visible on the left during horizontal scrolling, using Freeze up to column and Unfreeze column. Images and embedded videos not inspected; no native UI test.

## Distill
A wide operational table can preserve row identity using presentation rather than schema duplication. Synthetic counterexample: a grant reimbursement table has a record title at left and amount/reconciliation properties far right. Staff lose the visible identifier when scrolling, and a designer adds a second manually maintained identifier beside the amount. The two identifiers can diverge after a correction. First evaluate freezing the existing identifier and reducing unnecessary visible properties; retain a single authoritative identifier. This is a UI navigation remedy, not a guarantee against selecting the wrong row, not a permission control, and not a substitute for genuinely distinct business identifiers. Exact frozen-prefix behavior, device support and shared/personal persistence are not established by this text; do not assume them.

## Compare
Read full AUTO-130 (create-view-configuration-audit), AUTO-133 (view-filter-personal-vs-shared), auto-20261217-0342-view-tab-display-scope and auto-20261217-0040-database-search-minimum-pages. AUTO-130 covers configuration observability; AUTO-133 covers property visibility, filters and page opening. The recent events cover tab display and search threshold. None of these four texts states the freeze-column remedy or duplicated identifier divergence counterexample. Latest tree checked for directly named freeze/column events and target; no matching freeze event found. Filename screening and four-file comparison are not global semantic dedup. No slot claimed.

## Next
Independent reviewer should check historical aliases and source media; verify the specific counterexample and UI boundaries before recognition. Avoid more fragments of this source unless they close a real completeness gap. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
