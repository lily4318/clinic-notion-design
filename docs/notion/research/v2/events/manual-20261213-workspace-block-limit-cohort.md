# Workspace block limits — cohort correction
Trace: MANUAL-20261213-WORKSPACE-BLOCK-LIMIT-COHORT
Actor: manual repair pilot, not unattended scheduled run.
Canonical candidate: notion-api:workspace-block-limits (existing historical source AUTO-154; no new unique source).
Source: https://developers.notion.com/reference/workspace-block-limits
Publisher: Notion; accessed 2026-12-13; update date not displayed.
Baseline: 87a1ff0c99f6676f83d03dcd8be901f26e1aaf00
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Read all returned substantive text lines 21–67 of 73: Scope, grace, background templates, endpoint table (11 rows), structured 403 example and interpretation. No substantive visual media shown by text extraction; visual completeness not independently certified. Linked pages not counted as this source. The attempted unfurl-attribute retrieval was inaccessible; switched to this readable short source. No live Notion API calls.

## Distill — actual contradiction with historical knowledge
Current scope paragraph (lines 27–30) specifies that newly created single-member Free workspaces from 2026-11-23 midnight Pacific time have a 5,000 lifetime block ceiling; earlier single-member Free workspaces remain unlimited, and two or more counted members have a 1,000 ceiling. Guests and billing-exempt members do not count. Adding a second member lowers the 5,000 ceiling. Deleting content does not restore lifetime capacity; connection applicability and grace affect enforcement.
Historical AUTO-154 states that single-member Free workspaces are unlimited without the cohort exception. The current official text contradicts that blanket claim; do not reuse that historical rule as current. Historical evidence remains immutable.
Counterexample: a minimum-cost workspace planner caches unlimited capacity solely because the workspace has one member. A newly created workspace with the same membership can have a finite capacity; adding a counted member can further reduce it. Determine applicable plan, counted membership and creation cohort, preserving unknown if the needed fact is unavailable. Use existing workspace metadata when actually needed, not a new redundant business database. Capacity ceiling is not remaining quota or permission to write; grace, connection type and actual usage must be checked separately. No recommendation to change plan or membership or bypass restrictions.

## Compare
Actually read AUTO-154 (same source, direct outdated rule), AUTO-142 (template relation/defaults/repetition), V2 request limits and status codes. The 403 classification, lifetime deletion, template partial success and write/read distinction are already present; do not claim them as new. The dated single-member cohort exception and member-count transition is a concrete correction to prior knowledge, locally distinct from earlier hypotheses. Global semantic dedup and independent acceptance pending.

## Offline rule test
Executed six synthetic cases using the cutoff in Pacific standard time, assuming counted members already known and an applicable connection. Results:
{"plan":"free","members":1,"created":"2026-11-22T23:59:59-08:00","applicable":true,"expected":"UNLIMITED","actual":"UNLIMITED"}
{"plan":"free","members":1,"created":"2026-11-23T00:00:00-08:00","applicable":true,"expected":5000,"actual":5000}
{"plan":"free","members":2,"created":"2026-11-23T00:00:00-08:00","applicable":true,"expected":1000,"actual":1000}
{"plan":"free","members":1,"created":null,"applicable":true,"expected":"UNKNOWN","actual":"UNKNOWN"}
{"plan":"paid","members":2,"created":null,"applicable":true,"expected":"UNLIMITED","actual":"UNLIMITED"}
{"plan":"free","members":1,"created":"2026-11-24T00:00:00-08:00","applicable":false,"expected":"OUT_OF_SCOPE","actual":"OUT_OF_SCOPE"}
6/6 expected outputs. Test checks a proposed capacity classifier only, not actual plan enforcement, usage, grace, API access or paid-workspace functionality.

## Next
Independent review: verify current scope against linked official block usage help and historical rule, assess semantic overlap; mark superseded blanket statement in knowledge retrieval without editing history. Continue pending historical coverage and independent full reading. No formal R1–R10 assignment. No Notion/TEST, deployment, permissions, private data, or cost changes.
Input blobs: {"docs/notion/research/v2/protocol.md":"e0b88a15523c0f4759d18882f8a74d7d5cb42932","docs/notion/research/notion-deep-study-auto-20261123-1842-workspace-block-limits.md":"15e0460852e6ae05d79b5311ccf7576bd1525087","docs/notion/research/v2/events/manual-20261207-request-limits.md":"9d185c2c3a6ac72dc5a6a8f947a9f4f58a7bccce","docs/notion/research/notion-deep-study-auto-20261123-0636-database-template-relation-repeat.md":"6175fa5bba5f4c9c90fe2e797f15a48c2a4ca988","docs/notion/research/v2/events/manual-20261209-0742-status-codes.md":"805115eab7ea3be6e0480f140b4e7cfb9096c720"}
