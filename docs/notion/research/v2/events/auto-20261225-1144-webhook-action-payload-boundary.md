# Native webhook action — payload projection boundary
Trace: AUTO-20261225-1144-WEBHOOK-ACTION-PAYLOAD
Canonical candidate: notion-help:webhook-actions
Source: https://www.notion.com/help/webhook-actions
Publisher: Notion Help; accessed 2026-12-25; revision date unknown.
Baseline: eddce167d2c81a2ae95c6681d301b8f1f89219ef
State: PARTIAL; slot: null; formal rounds: 0; unique sources credited: 0.

## Learn
Opened canonical original, read substantive text lines 84–145, including plan eligibility, setup, limits and enterprise configuration. Images at 95,102,119 not inspected. Database automation can select properties for outbound content, whereas database button properties cannot be selected. Page body is outside supported payload; POST only, maximum five actions per automation. Failure pauses automation and requires manual resumption. No live calls.

## Distill
Discarded previous proposed recovery counterexample because AUTO-135 R7 already describes it. New candidate: a designer replaces an automatic outbound notification with a manual database button to reduce complexity, expecting identical configurable payload projection. Both expose Send webhook, but the documented property-selection capability differs. A second case: moving a required synthetic approval note from a database property into page body makes the native action unsuitable for conveying that note directly. Do not infer exact default button payload or guarantee omission of all properties. Select an existing property only if required by the business contract; if manual trigger is essential, verify supported payload before choosing a different mechanism. Do not duplicate entire page content or add a database merely for transport. Applies to native actions, not integration subscription event schemas or SDK signature verification.

## Compare
Read AUTO-135 (database-automations-failure-modes), auto-20261218-2036-automation-free-slack-correction and auto-20261225-0944-webhook-signed-shape-boundary in full. Recovery is duplicate; entitlement and receiver shape validation are distinct from sender projection capability. Latest event names checked for action/payload/shape overlap; generic historical files not globally searched, so local novelty only. No slot claimed.

## Next
Inspect source images and historical generic automation runs for payload projection aliases; independently review and consolidate if overlapping. No native test, no formal recognition. No Notion/TEST, deployment, permission, personal data, secrets or costs changed.
