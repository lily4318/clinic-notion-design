# Verification ownership default and review routing
Trace: AUTO-20261224-0837-VERIFICATION-OWNER-DEFAULT
Canonical candidate: notion-help:wikis-and-verified-pages
Source: https://www.notion.com/help/wikis-and-verified-pages
Publisher: Notion; accessed 2026-12-24; publication/update date not displayed.
Baseline: 657991df26a6a193694a4cba1fc545329149feea
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original; read substantive text lines 84–224 of 313, including wiki creation/reversal, verification, owners, database configuration, removal and management. Image links at 97–182 not visually inspected; no substantive tables or videos identified in extracted text. Lines 129–153 describe expiry notices to owners; 172–179 require at least one owner for verification; 184–202 describe Business/Enterprise database verification, automatic addition of Owner, creator default, optional no default, and single/unlimited owner configuration.

## Distill
Candidate new counterexample: an administrative assistant creates a reimbursement policy page on behalf of the policy reviewer. With creator-default ownership, expiry reminders are directed to the recorded owner rather than necessarily the responsible reviewer. A blue verification mark does not establish that the responsible role received a reminder. If no default is selected, explicitly establish ownership before verification; do not infer a fallback recipient. Use the native Owner property where it represents the review responsibility, rather than adding a duplicate reviewer field. If business approval and document maintenance are distinct responsibilities, do not conflate them. This is a synthetic inference, not an observed notification failure. Non-wiki verification is plan-limited; no upgrade recommended. No claim about delivery guarantees, automatic reassignment or access rights.

## Compare
Read full historical manual-20261211-property-object-verification-capability.md: its counterexample concerns API schema creation versus page-value writes, not creator-default review routing. Latest tree filename scan for wiki/verification/owner found only that related event before creation. No same-source/slot match identified in this limited scan; aliases and unrelated filenames remain unexamined. Global semantic dedup and independent acceptance pending.

## Next
Independent reviewer should compare ownership/reminder semantics against historical permission and notification records, inspect original images, and assess novelty. No R slot assigned. No Notion, TEST, deployment, permissions, private data or cost changes.
