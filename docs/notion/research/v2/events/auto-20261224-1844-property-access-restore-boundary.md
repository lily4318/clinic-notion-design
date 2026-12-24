# Property access — content restore is not policy rollback
Trace: AUTO-20261224-1844-PROPERTY-ACCESS-RESTORE
Canonical candidate: notion-help:database-property-access
Source: https://www.notion.com/help/database-property-access
Publisher: Notion; author and revision date not displayed; accessed 2026-12-24.
Baseline: ad7588b5c36cb11181f960c016b4b519a521b351
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.

## Reading
Opened original official help and read extracted substantive lines 84–210 of 298, including prerequisites, setup, access levels, person exceptions, interactions, limitations and troubleshooting. Three image references not visually verified; linked articles not counted.

## Distillation
L158 establishes that restoring a prior content version retains current column access rules rather than restoring historical rules. L149–157 distinguish administrator access, page access, overlapping exceptions and view/agent dependencies. L199–201 identifies workflow failures caused by inaccessible inputs.
Synthetic counterexample: a grant ledger's approval amount becomes inaccessible to an operator after a policy change. A historical content version is restored to recover an accidentally changed amount. The operator's workflow can remain broken because the current column policy persists. Conversely a previously broadened rule is not narrowed by restoring old content. Content recovery and policy recovery are separate acceptance criteria. Compare expected access and workflow behavior under the intended non-admin role; do not treat administrator success as evidence. Do not create a duplicate ledger or redundant amount field to compensate. This is a design inference, not a native test or authorization to change permissions.
Boundary: this concerns version restoration, not trash recovery or API restore; no claim about recovering old policy via other mechanisms. No live access tests.

## Compare
Full text read: notion-deep-study-auto-20261121-1442-sharing-permissions.md (broadest grants, page-level access, parent moves); v2/supervision/20261223-auto82-effective-access-review.md (existing edit vs creation); v2/events/auto-20261216-1340-trash-page-restore-parent-boundary.md (API recovery eligibility). None of these three addresses column policy persistence during content version restoration. Generic widest-access and workflow dependency concepts are not claimed as new. Latest tree filename scan found no property-access/permission or restore-boundary event matching this unit; this is local screening only, not global semantic dedup. No slot assigned, no self-validation.

## Next
Independent review of the restore clause, visual media, source aliases and historical policy recovery cases; verify distinctness before assigning any slot. Research file only; no Notion/TEST, deployment, permission, personal data or fee changes.
