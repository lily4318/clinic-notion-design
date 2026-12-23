# Form branch switching — stale answer semantics
Trace: AUTO-20261223-1544-FORM-BRANCH-STALE-VALUE
Canonical candidate: notionsolutions:notion-form-conditional-logic
Source: https://notionsolutions.net/notion-form-conditional-logic/
Author: Kevin Turner; independent publication; published 2026-12-16; accessed 2026-12-23.
Baseline: 1c5732b47e0bd450dac35c7aac4371db78c73303
State: PARTIAL; slot: null; formal rounds: 0; new unique sources recognized: 0.

## Learn
Opened original and read all substantive text L11–43 including two-route table, setup, preview, submission checks and troubleshooting. Four image links (cover and three UI illustrations) not visually inspected; linked demonstration not inspected. Official https://www.notion.com/help/forms corroborates plan and multiple-choice prerequisites, not persistence semantics. L37–40 explicitly proposes entering a date on one route then switching and inspecting the saved row. It does not report the outcome.

## Distill
Visibility is not a data validity predicate. Synthetic counterexample: an applicant selects new grant, enters 100000, switches to adjustment of existing grant, enters -5000; if a stale initial amount survives, a downstream classifier based on nonempty initial amount could incorrectly create a new grant. Use the explicit final operation type to select relevant fields; reject missing required fields for that route, and do not infer that hidden values were cleared. Retain one intake database if both routes are the same request entity; do not conflate intake with actual ledger mutation. No additional helper field needed if operation type already exists. This is a proposed design/test, not an observed Notion defect. Business/Enterprise branching only; no paid upgrade or live test authorized.

## Compare
Read full AUTO-153 (forms-schema-sharing, schema sync, anonymous identity, destination, permissions, automation and relation validation) and auto-20261218-2244-form-original-database (linked view creation and same-source multiple forms). Neither describes same-session route switch with stale value causing misclassification. General submission validation is already known and not claimed new. Latest tree checked for branch/stale/conditional form filenames; no matching event path. This is local comparison only; canonical aliases and global semantic overlap remain unverified.

## Next
Independent reviewer inspect images and historical aliases, assess novelty of route-switch counterexample; if duplicate reject. Native behavior remains unknown; no live operation. No formal slot, no self-validation, no Notion/TEST, deployment, permissions, personal data or costs changed.
