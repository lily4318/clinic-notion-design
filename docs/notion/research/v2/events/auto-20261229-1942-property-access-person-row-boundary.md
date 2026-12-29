# Person-property exception is row scoped, not a column-wide grant
Trace: AUTO-20261229-1942-PROPERTY-ACCESS-PERSON-ROW
Canonical candidate: notion-help:database-property-access
Source: https://www.notion.com/help/database-property-access
Publisher: Notion; author/revision date not displayed; accessed 2026-12-29.
Baseline: ed90b92d6e5e423a0ab4a68dd4fb23e8463702b5
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.

## Reading and distillation
Opened original, read substantive text lines 84–210 of 298, including setup, access levels, person exceptions, interactions, limitations and troubleshooting. Three image references not visually verified. Lines 138–146 distinguish a row-dependent person-property exception from a grant over all values in the column; lines 149–156 constrain this by page access, administrator bypass and broader grants.

Candidate counterexample: in a synthetic grant ledger, an operator owns grant A but not grant B. Both pages are readable; a person-property exception allows editing the amount of owned rows. An acceptance test that checks only A and then assumes the entire amount column is editable would be invalid. Check B as a negative control and C (owned but page inaccessible) as a separate negative control. No additional owner table is needed if an existing owner field accurately represents responsibility. Do not infer effective access from the exception alone: other grants and administrator access can change the result. This is a design inference, not a native test or permission change.

## Compare
Latest tree and full-text local screening of 2 matching files: docs/notion/research/v2/events/auto-20261224-1844-property-access-restore-boundary.md; docs/notion/research/v2/supervision/20261223-auto82-effective-access-review.md. The December 24 event focuses on policy persistence during content restoration, not the scope of person-property exceptions. Generic widest-access and page-access rules are not new. Same canonical source already exists; no new source credit or slot claim. Global semantic overlap remains unresolved; local screening is not proof of novelty.

## Next
Independent reviewer should check row-dependent exception scope against all historical permission cases and inspect source images; if overlapping, retain only as supplementary evidence. No Notion/TEST, deployment, permission, personal data or fee changes.
