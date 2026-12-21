# Automation variable filter versus explicit target
Trace: AUTO-20261221-2041-FORMULA-VARIABLE-FILTER-TARGET
Actor: research-auto. Date: 2026-12-21.
Canonical candidate: notion-help:common-formula-errors (existing candidate).
Source: https://www.notion.com/help/common-formula-errors
Publisher: Notion; revision date unknown.
Baseline: 6c1adcb0355dfe5707b15fa9a340c1a50b60d457
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Directly opened original, 239 extracted lines; read substantive text 84–151, all eight sections. Image at 92 not inspected. Evidence 127–135: custom automation variables are unsupported as dynamic filters for pages to edit; the documented alternative selects a variable representing the trigger page directly as the edit target.

## Distill
Distinguish selecting a known page by identity from finding an unknown set of pages by a dynamic predicate. Synthetic counterexample: a grant review automation already knows the triggering review page but attempts to find it again through an Edit pages filter containing a custom variable. The unsupported filter is unnecessary: select the trigger-page variable as the target instead. This does not solve a requirement to discover all other grant records matching a calculated criterion; do not silently substitute the trigger page for those records. Prefer existing page identity where the intended target is already known; no extra lookup database or persisted variable field. Native execution, arbitrary page-list targeting and dynamic multi-record selection not verified.

## Compare
Read full AUTO-113, AUTO-135, runs/auto-20261114-0840-database-automations.md and auto-20261221-1944-formula-variable-action-scope.md; prior records address view trigger scope, cross-database permissions, chaining and same-action variable dependencies, not this filter-versus-direct-target distinction. Also read formula replay binding, same-request relation and free Slack correction events. Latest tree checked for variable/filter-target filenames; only prior variable-action candidate matched relevant source. No formal slot occupied by this event; global semantic dedup and numbered historical coverage remain incomplete. Local candidate only.

## Next
Inspect original image and independently verify novelty, especially historical button targeting and dynamic filters; do not count this partial reread. No native tests or changes to Notion, TEST, deployment, permissions or costs.
