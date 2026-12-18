# Chart group coverage is not database completeness
Trace: AUTO-20261218-1840-CHART-GROUP-COVERAGE
Canonical candidate: notion-help:charts
Source: https://www.notion.com/help/charts
Publisher: Notion; accessed 2026-12-18 Taiwan; author/update date not displayed.
Baseline: f87e6736e9cf230d033d3e1159ba316122c2ad3d
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, read returned lines 82–264 of 377 (creation, chart types, axes, styling, drilldowns, export, dashboard introduction). Lines 106–109 specify a display ceiling of 200 groups and 50 subgroups and possible omission of nested sub-items unless flattened. Lines 149–151 exclude certain property types from axes. Lines 228–245 describe drilldown limitations. Remaining dashboard text, linked images and video not inspected; no full-reading claim.

## Distill
A chart based on the correct source is not necessarily an exhaustive representation of that source. Synthetic counterexample: a grant dashboard groups 201 distinct daily dates with one completed session per date; the documented 200-group display ceiling prevents simultaneous representation of all 201 groups. A designer cannot infer the total number of sessions from counting visible groups. The documentation does not establish which groups are omitted or whether totals include omitted groups. Keep the authoritative database and use a suitable filtered time window or coarser grouping if the task permits, with a separate existing table view for reconciliation; do not duplicate records or add a database just for a chart. A 200-group window is within the documented group ceiling but is not proof of complete rendering: filters, subgroups and nested items still matter. No native chart behavior tested.

## Compare
Read auto-20261218-1742-page-layout-scope and manual-20261211-minimum-sufficient-design (design discussion and test results). Shared source and minimal views are already known; the chart-specific cardinality ceiling counterexample is not stated in those passages. Latest tree filename screening for chart/dashboard/sub-item found no directly named historical event; this is not global semantic dedup, and unnamed aliases may exist. No slot claimed.

## Next
Independent review of chart limits and historical aliases; inspect remaining text and media before full-reading claim. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
