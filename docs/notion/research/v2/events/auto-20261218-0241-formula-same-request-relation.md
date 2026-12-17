# Formula dependency in the same schema request
Trace: AUTO-20261218-0241-FORMULA-SAME-REQUEST-RELATION
Actor: research-auto. Date: 2026-12-18.
Canonical candidate: notion-api:property-object (existing source).
Source: https://developers.notion.com/reference/property-object
Publisher: Notion; publication/update date not displayed.
Baseline: 604d62eb3b1fa2100f12143114f2eec380b6464b
State: PARTIAL; slot: null; formal rounds: 0.
## Learn
Actually opened official Data source properties, extracted lines 21–706 of 1603, including formula section 420–477. At line 431 the documentation explicitly permits formula references to a relation or reciprocal two-way relation introduced in the same create/update request. Line 430 limits traversal and requires readable related sources. Remaining sections and visual completeness not verified.
## Distill
A schema planner need not always wait for a separate request to create the relation before submitting its dependent formula. Counterexample: a synthetic grant schema installer creates the relation in request A, then creates its formula in request B; interruption between requests leaves a relation-only schema that an installer may mistakenly mark ready. For a supported same-request relation/formula dependency, submit together when the target data source and names are resolvable. This reduces the specific client-side interruption window, not proof of server-side transaction atomicity or successful evaluation. Do not generalize to arbitrary cyclic dependencies, cross-workspace relations, inaccessible targets, or creation of multiple independent data sources. Verify returned schema and actual formula behavior before declaring ready. No extra business database.
## Compare
Read full pinned events auto-20261211-0644-formula-replay-binding (stale name reuse), manual-20261211-property-object-verification-capability (schema vs value capability), and notion-deep-study-auto-20261123-0237-relations-rollups-full-section-audit (relation cardinality, copying and rollup semantics). These do not explicitly cover the same-request dependency and client interruption counterexample. General schema verification overlaps; global semantic novelty and source aliases remain unverified. Same canonical source, no new unique source; no slot assigned.
## Next
Check endpoint-specific create/update constraints and independent review; complete original reading and global dedup before recognition. No live API or offline execution claimed. Only GitHub research event written.
