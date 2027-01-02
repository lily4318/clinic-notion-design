# Locked page API audit drift
Trace: AUTO-20270102-1645-LOCKED-PAGE-API-AUDIT-DRIFT
Canonical candidate: notion-api:patch-page (existing AUTO-149 source)
Source: https://developers.notion.com/reference/patch-page
Publisher: Notion; accessed 2027-01-02; publication/update date not verified; documented API version 2026-12-01.
Baseline: b103d442594eb48af9e47269827cd9a46617ce80
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original; inspected examples, response codes, use cases and schema (extracted lines 111–768 and 886–1225, with overlapping excerpts). Expanded nested schema and visual completeness not verified; not full independent reading. Lines 894–896 explicitly distinguish UI locking from API updates; 1015–1019 say omitting lock parameter preserves lock state; 922 requires update capability. Lines 910–921 distinguish silent human notifications from continuing automations, webhooks and audit history.

## Distill
Candidate counterexample: an approved synthetic record is locked with amount 100. A queued authorized API update sends amount 120 without is_locked. The resulting record can still be locked and approved while amount changes. Comparing only approval and lock flags before and after therefore misses drift; even an unchanged lock flag is not evidence that no update occurred. This is a contract-derived hypothetical, not a native test. If an application checks approval before queuing a write, that check alone does not guarantee the condition remains true at execution. Recheck existing approval and relevant values at execution, and verify resulting state; this reduces risk but does not establish atomic compare-and-set. For strict immutability, evaluate actual writer coordination and authorization separately. Do not add redundant business tables merely for UI lock. Applies to authorized page-property updates; not a claim that unauthorized connections can write or that every queued operation succeeds.

## Compare
Read full AUTO-136 database-lock-permissions (UI structure lock vs permissions, reversible locks), AUTO-149 update-page-array-replacement (same canonical source, stale arrays and concurrent overwrites), and auto-20261224-0241-personal-unlock-observer-boundary (different observers see different lock states, explicitly excludes API inference). Do not claim lock versus permissions or stale writes alone as new. Candidate distinction is unchanged lock and approval flags masking a scalar API mutation; local comparison only. Latest tree checked target and relevant filenames; no slot claimed, global semantic dedup and independent review pending.

## Next
Independent reviewer compare against all audit/approval and API mutation historical cases, verify source completeness and novelty. No formal/TEST, deployment, permissions, personal data, secrets or cost changes.
