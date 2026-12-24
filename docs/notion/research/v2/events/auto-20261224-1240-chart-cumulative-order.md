# Cumulative chart availability depends on axis ordering
Trace: AUTO-20261224-1240-CHART-CUMULATIVE-ORDER
Canonical candidate: notion-help:charts (existing AUTO-77 source)
Source: https://www.notion.com/help/charts
Publisher: Notion; accessed 2026-12-24 Taiwan; author/update date not displayed.
Baseline: e5ddd5603a221ce66e6189a4635977480a60a217
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened original and read substantive text lines 84–288, including chart creation, axes, style, drilldowns, export, dashboard and availability. Images and embedded video not inspected. Lines 175–176 restrict cumulative option to Count or Sum with ascending X-axis order.

## Distill
Cumulative presentation is not independent of axis ordering. Synthetic case: January reimbursements 100, February 200, March 300. Ascending chronological sum yields 100, 300, 600. A reviewer requests newest month first and assumes the same cumulative option remains available; documented eligibility does not support that assumption. Keep chronological chart for running totals and use an existing descending table view for recent transactions. Do not add stored cumulative amounts solely to compensate for a presentation preference. Boundary: if a genuine reverse-order cumulative measure is required, define its semantics separately; the source does not establish native behavior after changing order or whether filters include earlier periods. No native test.

## Compare
Read events auto-20261218-1840-chart-group-coverage, auto-20261223-1742-chart-template-quota and supervision 20261222-auto77-chart-drilldown-boundary in full. Their explicit counterexamples concern cardinality, entitlement and reconciliation, not cumulative option eligibility under descending order. Historical AUTO-77 itself not located by filename in current tree; global semantic overlap unresolved. No slot claimed.

## Next
Independent reviewer locate historical AUTO-77 by index and compare cumulative/order semantics; inspect original media and assess novelty. No Notion/TEST, deployment, permissions, personal data, secrets or additional costs.
