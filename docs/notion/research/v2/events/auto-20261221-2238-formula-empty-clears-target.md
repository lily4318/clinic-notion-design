# Automation typed empty is an explicit clear, not a skipped update
Trace: AUTO-20261221-2238-FORMULA-EMPTY-CLEARS-TARGET
Canonical candidate: notion-help:common-formula-errors (existing candidate).
Source: https://www.notion.com/help/common-formula-errors
Publisher: Notion; author and revision date not displayed; accessed 2026-12-21.
Baseline: 21d25c03d7001dbf9c3e116ff008c25370acd09c
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Directly opened original, 239 extracted lines, read substantive text 84–151, all eight sections. Image at 92 not inspected. Lines 102–108 explain typed empty versus text return; lines 142–148 explain that the empty branch explicitly clears the updated property and offer view-scoped exclusion as an alternative.

## Distill
Synthetic grant review: a previously recorded follow-up deadline must survive a temporarily missing approval date. A date calculation guarded by empty() avoids the undefined-input error but clears that deadline. If missing input means no update, restrict the automation to eligible pages using an existing filtered view; if missing input means invalidate the deadline, explicit clear is appropriate. Distinguish return-type validity from mutation intent. No extra database or field is required solely for this distinction. View membership at trigger time matters; exclusion can also skip other actions, so do not apply indiscriminately to a multi-action workflow. No claim of native execution or transactional behavior.

## Compare
Read seven related full files at 21d25c03d7001dbf9c3e116ff008c25370acd09c: AUTO-135 database automations failure modes, AUTO-139 formula empty zero audit, webhook net-zero transition, custom-block status empty, custom-block property mapping null, formula variable action scope, formula variable filter target. AUTO-135 already covers empty-date failure and view scope; AUTO-139 covers zero versus missing input. Neither establishes the explicit clearing of a previously populated target by the typed-empty fallback. Other records concern distinct mechanisms. Candidate novelty is this mutation consequence, not generic null handling. Latest tree checked for relevant filenames and target absence; global semantic dedup and independent acceptance pending, no slot claimed.

## Next
Independent reviewer should compare historical update-property clearing and automation view eligibility studies; inspect source image. No native test performed. Next research should switch source or close completeness gaps rather than repeatedly splitting this article. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
