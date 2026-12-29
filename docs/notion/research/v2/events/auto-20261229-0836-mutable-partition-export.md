# Mutable secondary partitions can omit rows during full exports
Trace: AUTO-20261229-0836-MUTABLE-PARTITION
Canonical ID: notion-dev:guides/data-apis/query-large-data-sources (existing source)
Source: https://developers.notion.com/guides/data-apis/query-large-data-sources
Publisher: Notion; accessed 2026-12-29; update date not displayed.
Baseline: d1c8b497964765ba8c8ca43351f19aba3f7aafd4
State: PARTIAL; slot: null; formal rounds added: 0.

Read substantive extracted lines 83–251, including algorithm, code, SDK helpers, minute collision, alternatives and views. Visual completeness and linked cookbook not verified. No live API.
Evidence: lines 218–220 recommend secondary filters when minute buckets exceed the cap; lines 131–134 explain why mutable timestamps can shift rows between windows.
Distillation: the same stability requirement applies to secondary partitions. A status-based split is not a snapshot if statuses change between queries. ID dedup fixes duplicates but cannot recover omitted rows. This is an inference, not a documented API guarantee.
Counterexample: read open partition, then a closed row becomes open before reading closed partition. The row is absent from both collected sets despite each query completing. Synthetic executed result: first=["A"], second=[], missed=["B"]. Expected missed B; PASS. Model only, no native test.
Boundary: for static datasets or stable exhaustive disjoint categories, secondary partitioning is reasonable. For mutable data, use existing immutable partition keys where sufficient, or a controlled stable export/reconciliation strategy; do not add fields or databases by default. Even immutable partition keys do not guarantee a transactional snapshot under concurrent inserts/deletes.
Compare: read AUTO-123 and AUTO-148 in full; both cover cap, mutable last_edited_time, minute collisions, OR filters and ID dedup. Neither explicitly tests a mutable secondary status partition causing omission. Local distinction only; global semantic dedup pending. Latest tree relevant filename check: docs/notion/research/notion-deep-study-auto-20261122-1042-query-large-data-sources.md; docs/notion/research/notion-deep-study-auto-20261123-1239-large-data-source-query-cap.md. No formal slot claimed.
Next: independent review of semantic overlap and source completeness; evaluate stable partition alternatives on synthetic data. No production, TEST, deployment, permissions, private data or cost changes.
