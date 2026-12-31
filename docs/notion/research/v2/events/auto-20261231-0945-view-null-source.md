# View object — nullable dashboard source
Trace: AUTO-20261231-0945-VIEW-NULL-SOURCE
Canonical candidate: notion-developers:reference/view
Source: https://developers.notion.com/reference/view
Publisher: Notion; accessed 2026-12-31; publication/update date and API version not displayed on this object page.
Baseline: f7b1d04db10db8717e942ebf1f73f33a9fb0b530
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, read all substantive returned lines 21–72 including supported types, object fields and custom settings tables. Visual completeness not independently certified. Lines 52–53 distinguish parent database from scoped source and allow null source for dashboards; line 65 identifies widget parent dashboard separately. Lines 70–72 describe custom bindings excluding inherited defaults and limited to readable bindings.

## Distill
Synthetic counterexample: a grant-management inventory rejects every view with null data_source_id as corrupt, silently losing a valid dashboard and its reconciliation entry point. Distinguish dashboard container identity from widget and source identity. A dashboard with null source is not evidence of missing data; preserve it and inspect its widget configuration when needed. Conversely null on an ordinary table is not established as valid by this rule. Do not fabricate a source or create a redundant database. A widget's dashboard_view_id is not its database ID. Custom binding lists are not proof of complete effective bindings because inherited defaults are excluded. No native API test claimed.

## Compare
Read full returned contents of AUTO-131 (20261122-1839 retrieve-view-contract), AUTO-152 (20261123-1640 retrieve-view-read-contract), auto-20261229-0735-custom-view-contract-discrepancy and auto-20261220-0439-delete-dashboard-widget-cascade. Earlier retrieval records cover identity mixups, metadata versus rows and permission ambiguity, not the specific null-source rejection case. Custom contract event concerns enum/prose disagreement, deletion event concerns cascade. Latest targeted prewrite candidates checked: docs/notion/research/v2/events/auto-20261220-0439-delete-dashboard-widget-cascade.md; docs/notion/research/v2/events/auto-20261231-0640-dashboard-filter-coverage.md. Local comparison only; global semantic dedup and independent acceptance pending. No slot claimed.

## Next
Independent reviewer compare nullable source counterexample against all view inventory and dashboard history; verify object schema and visual completeness. Reject if redundant. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
