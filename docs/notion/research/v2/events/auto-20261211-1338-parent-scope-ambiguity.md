# Parent object — ambiguous workspace scope
Date: 2026-12-11; trace AUTO-20261211-1338-PARENT-SCOPE.
Canonical candidate: notion-api:parent-object
Source: https://developers.notion.com/reference/parent-object
Publisher: Notion; publication date unknown.
Baseline: 4d8d8db021e743a3678e7b5b034ed93ccd3b7612
State: PARTIAL; slot: null; formal credit: 0.

Read original extracted lines 21–129 (136 total), all six parent types, tables and JSON examples. Visual rendering not independently checked. Lines 27–38 distinguish retrieval and creation contracts; 85–99 explicitly describe team-level pages using the same workspace parent representation as top-level pages. Lines 115–129 distinguish agent instruction parents.

Distillation: parent is structural metadata, not a unique management-scope classifier. Synthetic counterexample: a workspace-root page and a team-level page both return {type:"workspace",workspace:true}. A backend inventory that groups them as a single administrative root or assumes identical access from that representation loses the distinction. Keep scope unresolved when the parent alone is insufficient. Do not create extra team databases or duplicate ownership fields solely to compensate; obtain independent scope evidence only when the actual task requires it. No claim about actual access, team membership or API behavior beyond the documented representation.

Local comparison: full pinned AUTO-157 move-page-parent-type (b4c61c6ee726215fb9bc2c8e394ef1948c71689c) covers destination type, permissions and business ownership; AUTO-154 workspace-block-limits (15e0460852e6ae05d79b5311ccf7576bd1525087) covers quota; custom emoji workspace event (d82d349d9c093fbcfe77564863f6eb8b4b6811a0) covers workspace-local resource IDs. General scope and authorization principles overlap; specific indistinguishable parent representations not present in these three records. Global novelty remains unverified.

Executed synthetic classifier: p=>p.type==="workspace"?"SCOPE_UNRESOLVED":p.type==="page_id"&&p.page_id?"PAGE_PARENT_ONLY":p.type==="data_source_id"&&p.data_source_id?"SOURCE_PARENT_ONLY":p.type==="agent_id"&&p.agent_id?"AGENT_PARENT_ONLY":"UNRESOLVED"
Cases 1 and 2 represent distinct hypothetical root/team contexts with identical API parent input. Neither is classified as an administrative scope. Cases 3–5 return structural type only; case 6 missing ID stays unresolved.
Results: [{"case":1,"expected":"SCOPE_UNRESOLVED","actual":"SCOPE_UNRESOLVED"},{"case":2,"expected":"SCOPE_UNRESOLVED","actual":"SCOPE_UNRESOLVED"},{"case":3,"expected":"PAGE_PARENT_ONLY","actual":"PAGE_PARENT_ONLY"},{"case":4,"expected":"SOURCE_PARENT_ONLY","actual":"SOURCE_PARENT_ONLY"},{"case":5,"expected":"AGENT_PARENT_ONLY","actual":"AGENT_PARENT_ONLY"},{"case":6,"expected":"UNRESOLVED","actual":"UNRESOLVED"}]
6/6 matched expected; not live Notion tests.

Next: independent review of historical hierarchy/scope overlap and visual completeness. Do not repeat this counterexample. No production, TEST, permission, schedule or deployment changes.
