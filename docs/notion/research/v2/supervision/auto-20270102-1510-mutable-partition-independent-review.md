# Independent review — mutable secondary partition export
Date: 2027-01-02; trace SUP-20270102-1510; baseline 173701ad1b5a6207d4d8b43943c1373fec5bb58d
Reviewed event: docs/notion/research/v2/events/auto-20261229-0836-mutable-partition-export.md
Canonical source: notion-dev:guides/data-apis/query-large-data-sources
Source: https://developers.notion.com/guides/data-apis/query-large-data-sources (Notion, retrieved 2027-01-02; publication/revision date not displayed).
State: PARTIAL; slot: null; formal credit: 0.
Independent reading: retrieved substantive guide including cap detection, full windowing sample, minute collision, alternatives and view sample. Linked cookbook and visual completeness not independently verified. Guide recommends secondary filters for unsplittable minute buckets and explains mutable timestamp drift; it does not promise snapshot isolation.
Assessment: event inference is sound conditional on concurrent changes. Independent synthetic check: {"first":["A"],"second":[],"missing":["B"]}. No native API test. Stable control: without mutation both IDs are collected. Dedup cannot repair missing B.
Local comparison: AUTO-123 and AUTO-148 already cover cap, timestamp drift, OR branches and overlap. The 20261228 SDK first-seen event concerns stale values of observed IDs, not omission across mutable secondary partitions. The reviewed event is locally distinguishable; this replay is verification of its existing counterexample, not a new counterexample or reading slot. Global semantic dedup remains incomplete. Do not count repeated recent cap/OR/minute findings as new knowledge.
Boundary: stable exhaustive partition keys suffice for static membership; concurrent insert/delete and changing filter membership remain separate consistency issues. Prefer existing stable keys and reconciliation over adding business fields by default.
Next: independently check historical semantic aliases for mutable partition membership and complete source coverage before any formal slot. No production/TEST, permissions, deployment, private data or cost changes.
