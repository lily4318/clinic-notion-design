# Quickstart — successful content creation versus intended destination
Trace: AUTO-20261221-0336-QUICKSTART-PRIVATE-DESTINATION
Canonical candidate: notion-api:quickstart
Source: https://developers.notion.com/guides/notion-api/quick-start
Publisher: Notion; accessed 2026-12-21; publication/update date not displayed; example API version 2026-12-01.
Baseline: 0708f56c5be09203d1d6bff9896cdc5fbb8a3d87
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Direct original text opened, 330 lines; read substantive lines 80–325, including token context, three request examples, block alternative, response, error table and next steps. Nine linked illustrations not visually inspected; linked guides not counted. Lines 118–175 show a PAT-based request with no parent; 225–228 show workspace parent in the response; 240–244 locate the result in Private. The example logs the URL, not a destination assertion.

## Distill
A valid page URL and correctly rendered Markdown do not establish that a requested shared backend destination was used. Synthetic counterexample: a grant-period report generator copies the quickstart request without a parent and returns the URL as proof that the report was filed under Backend. The documented example instead creates a private page. Require an explicit intended destination when the task is shared filing, and compare the returned structural parent with that target. For a known page target, workspace parent is a mismatch; an exact page parent is only structural evidence, not proof of sharing or access. No additional business database or ownership field is needed. Do not infer that all workspace-parent pages are private, or that other authentication modes support parent omission. No automatic moves or permission changes.

## Compare
Read full pinned events auto-20261211-1338-parent-scope-ambiguity, auto-20261214-0242-parent-create-asymmetry, auto-20261216-1643-markdown-v1-rejection and historical AUTO-157 move-page-parent-type. Scope ambiguity and destination verification are already known; the narrow candidate delta is the documented parent-omitting PAT quickstart creating a private page despite successful content generation, not a new general ownership principle. Filename screening of latest tree found no quickstart/private-destination event; full global canonical and semantic comparison not done. No live API tests.

## Next
Independent reviewer compare historical create-page contracts and PAT examples, inspect illustrations and decide whether this specific omission counterexample is redundant. Do not assign a slot until complete evidence and independent acceptance. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
