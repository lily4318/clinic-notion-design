# Storage accounting is not attachment-row accounting
Trace: AUTO-20261231-0137-STORAGE-REFERENCE-ACCOUNTING
Canonical candidate: notion-help:file-storage-limits-in-notion (existing source)
Source: https://www.notion.com/help/file-storage-limits-in-notion
Publisher: Notion Help; accessed 2026-12-31; author/update date not displayed.
Baseline: f5323595821094624c0c2e6e230ddb357b65489b
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, substantive lines 84–177 including plan table, inclusion/exclusion, warnings and recovery. Two image references not visually inspected. Source says repeated use of the same file within a workspace counts once (line 124); replaced files, history-only files and files on archived/deleted pages are excluded (129–133). Meter is daily, not real-time. Creation cohort applicability is qualified, not universal.

## Distill
Candidate counterexample: a reimbursement receipt is reused on two active pages. A storage estimate that sums attachment rows double counts it; archiving one page cannot be assumed to reclaim the entire file size while another active reference remains. This is an inference from the stated accounting rules, not a verified backend reference-count algorithm. Likewise identical bytes uploaded independently are not established to be the same file. For minimum sufficient design, use native storage reporting rather than building a redundant attachment quota ledger; preserve existing business records and do not automate deletion or archiving for capacity. No claim of exact identity algorithm, immediate recovery, or cross-workspace dedup.

## Compare
Read full auto-20261225-2141-file-storage-daily-recovery.md and manual-20261213-workspace-block-limit-cohort.md. Prior storage event explicitly already notes same-file reuse and unknown identity algorithm; these are not new knowledge. Its counterexample concerns asynchronous recovery after deletion of a unique file. The candidate extension concerns shared-reference accounting and why deleting one reference cannot be presumed to reclaim unique bytes, locally distinct but global novelty unverified. Block-limit event concerns lifetime blocks, not file reference accounting. Latest tree filename screening found docs/notion/research/v2/events/auto-20261225-2141-file-storage-daily-recovery.md. No global semantic dedup or independent acceptance.

## Next
Independent review should assess whether shared-reference counterexample is genuinely distinct, inspect images and source aliases; do not assign a slot until all requirements met. No live Notion calls or changes, no deployment, permissions, private data, secrets or costs.
