# Database version restore — mixed temporal state
Trace: AUTO-20261226-0144-DATABASE-VERSION-RESTORE-SCOPE
Canonical candidate: notion-help:duplicate-delete-and-restore-content
Source: https://www.notion.com/help/duplicate-delete-and-restore-content
Publisher: Notion; author and revision date not displayed; accessed 2026-12-26 Taiwan.
Baseline: 630df4009a491060758f8a41fdbccc388d23d469
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original and read substantive extracted lines 84–298, including deletion, trash stages, archive, version history, mobile, deleted properties and FAQs. Image references at 151,187,227,241,254 not visually inspected. L237–244 distinguish database row/property restoration from individual page body restoration, optional inline database restoration, possible view changes and retained current column access rules.

## Distill
Synthetic counterexample: a grant ledger amount changes from 100 to 150 and its page narrative changes accordingly. Restoring the database to the earlier version can return the amount to 100 while the narrative remains 150. Restoring the containing page with an inline database also offers a choice whether to restore database rows/properties. Thus a successful restore is not proof of a coherent business snapshot. Verify existing amount and narrative against the intended recovery point, and check relevant views; restore individual page contents only when required. No new backup database or duplicate amount field is justified by this example. Current column policy persistence is already known, not new. No claim of transactional cross-page restore, exact snapshot synchronization, or native test.

## Compare
Read full AUTO-158 delete-block-trash-semantics, auto-20261216-1340-trash-page-restore-parent-boundary, auto-20261224-1844-property-access-restore-boundary, auto-20261224-2137-deleted-property-recovery-budget, auto-20261225-2141-file-storage-daily-recovery. These concern trash, API eligibility, policy persistence, schema recovery budget and delayed quota recovery respectively, not the amount/body temporal mismatch. Previous 00:41 report proposed this same candidate without persistence; this event completes its text reading and local comparison, not a second independent slot. Latest tree screened version/restore/history filenames; global aliases and semantic dedup remain unresolved.

## Next
Independent reviewer verify images, same-source historical aliases and mixed-state counterexample; no slot until full criteria. No Notion/TEST, deployment, permissions, personal data, secrets or additional fees.
