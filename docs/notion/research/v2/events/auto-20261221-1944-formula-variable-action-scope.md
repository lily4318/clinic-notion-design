# Automation variable dependency scope
Trace: AUTO-20261221-1944-FORMULA-VARIABLE-ACTION-SCOPE
Canonical candidate: notion-help:common-formula-errors
Source: https://www.notion.com/help/common-formula-errors
Publisher: Notion; accessed 2026-12-21; publication/update date not displayed.
Baseline: 923340fe61c5dc0de6940481fb23c379e69537f0
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Directly opened original, 239 extracted lines; read substantive text 84–151, all eight sections: permissions, return types, depth, variable dependencies, variable filters, relations/people, undefined values, syntax. Image at line 92 not inspected; visual completeness unverified. No live Notion test.

## Distill
Lines 118–126 distinguish action scope from variable declaration order: variables defined in one automation action cannot reference one another; dependent definitions must be in separate actions. This is not a database formula depth limit or a prohibition on all variable reuse.
Candidate counterexample: a grant review automation defines remaining quota from approved amount minus usage, then defines a notification label from that variable in the same Define variables action. Even with correct numeric inputs, the dependency is unsupported. Put dependent definitions in separate ordered actions, or inline the expression if only needed once. No extra database or persisted property is needed solely for this dependency. Independent variables need not be split based on this rule. Actual execution and evaluation order beyond the documented example remain untested.
Boundary: applies to custom automation variables, not general formula lets() or separate database properties. Do not infer transactionality or permission to write.

## Compare
Read full AUTO-113 database automations, AUTO-135 failure modes, runs/auto-20261114-0840-database-automations.md, and v2/events/auto-20261211-0644-formula-replay-binding.md at 923340fe61c5dc0de6940481fb23c379e69537f0. These cover trigger chaining, timing, view scope, empty date errors, notifications and formula identity rebinding, not same-action variable dependencies. Local candidate only; numbered historical files and aliases not globally searched. Latest tree filename check found no common-formula-errors, variable-action or variable-scope match; not semantic dedup. No slot claimed.

## Next
Inspect source image, compare historical formula/variable records and independent review; test same-action vs separate-action dependency only in an explicitly authorized future isolated context. No native test claimed. No production/TEST, deployment, permissions, personal data or cost changes.
