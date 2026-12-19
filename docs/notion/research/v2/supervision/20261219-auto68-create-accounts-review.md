# AUTO-68 S02 independent source review — 2026-12-19
Status: PARTIAL; formal slot: none; formal credit: 0.
Historical source: docs/notion/research/notion-deep-study-automation-run-68-2026-10-28.md at 954527eb6f7235e6e933aef85a83366df57139d2.
Canonical: govuk-design-system:patterns/create-accounts
URL: https://design-system.service.gov.uk/patterns/create-accounts/
Maintainer: GOV.UK Design System team; publication date/version not verified.
Read on 2026-12-19: retrieved official text covering use/non-use, one-off references, delayed account creation, consistent labels, distinct sign-in journey, avoiding repeated entry, CAPTCHA accessibility, and UK National Insurance number warning. External linked guidance and rendered page completeness not verified.
Finding: account creation should serve recurring access needs; one-off status access may use references, but this does not establish sufficient authentication for sensitive clinical information.
Synthetic counterexample: an employee account is deactivated while historical billing records still reference the employee. Cascading deletion of those records would destroy business history; retaining active access would be equally wrong. Separate access lifecycle from record lifecycle; retain historical attribution subject to retention rules, revoke access independently. No actual permissions or data changed. A one-time public status lookup is not equivalent to clinical access.
Local comparison: AUTO-68 S02 B already discusses cross-system revocation and access boundaries; A discusses audit attribution. The lifecycle example combines these with historical record preservation, so novelty is unproven and not credited. AUTO-61 distinguishes saved data from business completion; no claim of global deduplication. Existing AUTO-68 suitability review is a different source.
Next: move to AUTO-69 or resolve a genuinely missing source section; do not repeat this text check. Global semantic deduplication, independent acceptance and full source scope remain outstanding. No formal R1–R10 credit, no self-validation, no Notion or production changes.
