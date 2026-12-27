# Rollup percent per group — denominator scope
Trace: AUTO-20261227-1942-ROLLUP-GROUP-DENOMINATOR
Canonical candidate: notion-dev:reference/property-item-object (existing AUTO-140).
Source: https://developers.notion.com/reference/property-item-object ; Notion Docs; accessed 2026-12-27; author/update date not displayed.
Baseline: 8bbf5fb315f4e035a5f85ae8ee4d0fb3c9047b82
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.

## Learn
Read returned substantive lines 21–243 of 249, including common fields, response type table, four status examples, pagination, formula and rollup examples. L242 identifies percent_per_group and count_per_group among functions returning underlying items rather than a computed result. L208 and 242–243 distinguish dependency-limit unsupported. Visual/interactive completeness not independently certified.

## Distill
For a proposed report of the proportion of eligible grant applications in a review group, two batches with 2/2 and 0/8 group members yield 2/10=20%, not the unweighted mean 50%. More importantly the denominator must be defined by the report: if the eight rows are outside eligibility, the answer is 2/2=100%, not 20%. Complete retrieval is not proof of denominator eligibility. Use existing eligibility/status fields and compute numerator and denominator on the same explicitly defined population; no additional database. Empty population is undefined in this proposed metric. This is not a claim about Notion's native percent_per_group denominator, handling of empty or multivalued properties, or UI equivalence. Do not substitute this calculation when underlying items are unavailable.

## Compare
Read AUTO-140, AUTO-141, AUTO-162, pagination-resume-context, previous unique-union event, five group-related events and current same-day events. AUTO-140 already lists unsupported group functions. Weighted-average event already covers unequal batch weights; that arithmetic is NOT new. Candidate incremental contribution is explicit eligibility denominator scope, distinct from group label localization and chart display coverage. Substantial overlap with weighted-average principle; independent reviewer should reject if not genuinely novel. Global semantic dedup pending; no slot claimed.

## Offline checks
[{"batches":[[1,1],[0,0,0,0,0,0,0,0]],"naive":0.5,"global":0.2},{"batches":[[1,0],[1,0]],"naive":0.5,"global":0.5},{"batches":[[0],[1,1,1]],"naive":0.5,"global":0.75},{"batches":[],"naive":null,"global":null}]
Eligibility contrast on first case: all 10 eligible gives 0.2; only first two eligible gives 1. Synthetic arithmetic only, not native API or UI testing.

## Next
Independent review of denominator scope and overlap with weighted-average event; verify native group semantics from separate official source before any equivalence claim. Switch to a substantially different source next round. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
