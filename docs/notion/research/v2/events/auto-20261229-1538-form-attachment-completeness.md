# Public form submission versus attachment completeness
Trace: AUTO-20261229-1538-FORM-ATTACHMENT-COMPLETENESS
Canonical candidate: notion-help:file-storage-limits-in-notion (existing source)
Source: https://www.notion.com/help/file-storage-limits-in-notion
Publisher: Notion Help; accessed 2026-12-29; author and update date not displayed.
Baseline: 90bc1d672a50c87c06083a14a00c282574462732
State: PARTIAL; slot: null; formal rounds: 0; unique sources: 0.

## Learn
Opened canonical original today, read substantive text L84–177 including plan table, cohort caveat, counted/excluded files, meter, warnings, pause behavior and recovery. L163 explicitly permits public form submission without a file when the file question is optional and uploads are paused. Two image references (L105,176) not inspected; related links not counted. No live Notion operation.

## Distill
A successful intake record is not proof that its evidence was uploaded. Synthetic reimbursement intake: receipt question is optional to accommodate requests not requiring receipts. A receipt-required request is submitted while workspace uploads are paused, with no file. A workflow that treats row creation as complete evidence would wrongly approve it. Use the existing request type and attachment property to determine eligibility for review; keep incomplete intake pending. For uniformly mandatory evidence, consider making the question required instead; actual behavior of required questions under quota exhaustion is not established by this source. Presence of a file is necessary in this example, not proof of authenticity or final approval. No new database or redundant field needed. No upgrade, deletion, or permissions changes recommended.

## Compare
Read full auto-20261225-2141-file-storage-daily-recovery (same canonical, asynchronous recovery and existing-file access; not the optional public-form acceptance case), auto-20261223-1544-form-branch-stale-value (route switching and stale fields; general submission validation already known), and auto-20261218-2244-form-original-database (linked view creation). Candidate distinction is quota-induced missing evidence despite accepted submission, not general validation or a new source. Latest tree screened relevant filenames: docs/notion/research/notion-deep-study-auto-20261123-1742-forms-schema-sharing.md; docs/notion/research/v2/events/auto-20261225-2141-file-storage-daily-recovery.md. Global aliases and semantic overlap not established; no slot claimed.

## Offline test
Executed four synthetic cases for intake eligibility, not native Notion behavior:
[{"submitted":true,"requiredByBusiness":true,"files":0,"expected":false,"actual":false},{"submitted":true,"requiredByBusiness":true,"files":1,"expected":true,"actual":true},{"submitted":true,"requiredByBusiness":false,"files":0,"expected":true,"actual":true},{"submitted":false,"requiredByBusiness":true,"files":1,"expected":false,"actual":false}]
4/4 expected outputs. Eligibility is only a prerequisite for review.

## Next
Independent reviewer compare AUTO-153 and global history, inspect images, decide novelty; reject if overlapping. No formal recognition until independent acceptance and global dedup. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
