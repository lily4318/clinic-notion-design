# Database button notification recipient coverage
Trace: AUTO-20261218-2140-BUTTON-NOTIFICATION-FANOUT
Canonical candidate: notion-help:database-buttons (existing source AUTO46-R01).
Publisher: Notion Help; URL: https://www.notion.com/help/database-buttons
Accessed 2026-12-18; publication/update date not displayed.
Baseline: ce42f2dc97bd94adac288947c84f8e94ef6c92ee
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn and distill
Opened official original, 324 extracted lines, substantive text 82–237 including eligibility, setup, actions, mail, variables, formulas and errors. Line 127 describes native workspace notification recipients: up to 20 workspace people, or recipients associated with a People property. This is a recipient configuration boundary distinct from Gmail quotas and Slack plan eligibility. Images at 113, 118, 139, 169, 187, 217 and feedback iframe not inspected; no native test. 
Counterexample (synthetic): a grant review workflow has 21 explicitly selected workspace reviewers. A designer assumes a single native notification action can address every named reviewer directly because the button is available on the plan. The documented direct selection limit invalidates that assumption. A 20-person list meets this particular numeric constraint, but does not establish delivery. The People-property alternative is documented; its maximum, expansion and delivery behavior are not established here. Do not infer that the 21st recipient is silently dropped or that multiple actions guarantee delivery.
Minimum sufficient design: if actual work only needs a responsible reviewer, use existing responsible-person property and existing review queue; if every reviewer must receive a notification, verify recipient coverage before adopting the design. No extra database solely for notification fanout, no plan change. A queue is not equivalent to a mandatory notification.

## Compare
Read full historical AUTO-114 database-buttons-mail-errors, AUTO-137 database-buttons-permissions-recheck and runs/auto-20261114-0944-database-buttons. Their explicit counterexamples cover Gmail delay/limits, permissions, confirmation, atomicity, formula and trigger distinction, missing fields and connection failures. None explicitly describes the native notification direct-recipient numeric boundary or 21-person counterexample. Filename scan for notification/fanout/button yielded these three files; not global semantic dedup. Existing source, no new slot assigned. 
## Next
Independent reviewer to verify line 127 and related notification/automation history including aliases, inspect original images, and distinguish explicit recipients from People-property recipient expansion. No self-validation or formal credit. No Notion/TEST, deployment, permissions, personal data or cost changes.
