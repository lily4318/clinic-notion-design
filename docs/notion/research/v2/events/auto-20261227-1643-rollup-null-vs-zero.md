# Completed rollup with nullable numeric result
Trace: AUTO-20261227-1643-ROLLUP-NULL-VS-ZERO
Canonical candidate: notion-dev:reference/property-item-object (existing AUTO-140 source)
Source: https://developers.notion.com/reference/property-item-object ; Notion Docs, individual author and update date not displayed; accessed 2026-12-27.
Baseline: 6a5544622367d0536af57c3232331650c7df56f0
State: PARTIAL; slot: null; formal credit 0; unique source credit 0.

## Learn
Opened official original, read extracted substantive lines 22–244, including common fields, response shape table, status schema/value/write examples, pagination example, formula and rollup sections. Lines 213–219 explicitly allow a completed number or date result to be null. Lines 242–244 distinguish unsupported from incomplete. Cross-read retrieve-a-page-property lines 583–625 (current version 2026-12-01); not a separate credited reading. Visual/interactive tab completeness not independently verified.

## Distill
New candidate counterexample: a grant expense report calculates average eligible expenditure. A completed numeric rollup with null is not a numeric zero; using a null-coalescing default would falsely report a measured average of zero. A completed numeric zero, in contrast, is a valid numeric result. Completion and value availability are separate. The contract permits null but does not establish its cause; do not infer an empty population solely from null. For a business sum where empty population is explicitly verified and policy defines zero, zero may be derived separately, not misrepresented as the API result. Preserve typed result and completion state in existing report processing; no extra database or redundant column. The previous weighted-average example assumed nonempty numeric batches; this closes a distinct boundary without claiming actual native behavior.

## Compare
Read full AUTO-110, AUTO-126, AUTO-140, AUTO-141, AUTO-162 and auto-20261227-1543-rollup-weighted-average at baseline. AUTO-140 already covers unsupported/incomplete versus zero and metadata empty array; AUTO-110/126/141/162 cover pagination and access errors. Do not claim those as new. Specific completed number:null versus completed number:0 distinction and average report counterexample are not explicit in those six texts. Local comparison only, global dedup pending. Filename check found no matching null/zero rollup event; no slot claimed.

## Offline test
[{"more":false,"type":"number","number":0,"expected":"VALUE:0","actual":"VALUE:0","pass":true},{"more":false,"type":"number","number":null,"expected":"NO_NUMERIC_VALUE","actual":"NO_NUMERIC_VALUE","pass":true},{"more":true,"type":"incomplete","expected":"CONTINUE","actual":"CONTINUE","pass":true},{"more":false,"type":"unsupported","expected":"UNSUPPORTED","actual":"UNSUPPORTED","pass":true},{"more":false,"type":"number","number":120,"expected":"VALUE:120","actual":"VALUE:120","pass":true}]
5/5 expected classifications matched. Synthetic parser only; not a native API test or evidence of when Notion produces null.

## Next
Independent review of nullable result semantics and historical overlap; verify visual completeness and eligible-count semantics. No self-acceptance. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
