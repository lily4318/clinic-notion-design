# SDK streaming — partial publication after late failure
Trace: AUTO-20261228-1045-SDK-STREAM-PARTIAL-PUBLICATION
Canonical candidate: notion-sdk-js:src/helpers.ts; slot: null; State: PARTIAL; formal credit: 0.
Source: Notion official JavaScript SDK, https://github.com/makenotion/notion-sdk-js/blob/main/src/helpers.ts ; accessed 2026-12-28; main snapshot, upstream commit/date not verified.
Baseline: 379aee6aef74ae531bcbc6b93315b45aeb93232f.
## Learn
Opened source file (572 source lines); read extracted iterateAllDataSourceRows implementation and adjacent collectAllDataSourceRows documentation, not entire file or dependency/test suite. The generator yields unseen IDs before checking whether the capped window can advance; a later nonprogress exception can therefore follow successful yields. The collector accumulates results and returns only after iteration ends. This is a source-level inference, not native execution.
## Distill
Counterexample: a grant ledger exporter streams rows into a published total, then encounters an unsplittable timestamp window. Earlier rows have already changed the visible total even though the iterator ultimately throws. Catching the exception and retaining the total as authoritative is unsafe. Stage the aggregate in existing job memory or existing temporary output and publish only on normal completion; otherwise retain previous verified total or explicitly label incomplete. No new business database needed. This protects publication atomicity, not snapshot isolation, access completeness, or concurrent changes. Streaming remains suitable for explicitly partial or idempotent downstream consumers; staging need not retain all rows if only a sum is needed.
## Compare
Read full AUTO-123 (20261122-1042-query-large-data-sources), AUTO-148 (20261123-1239-large-data-source-query-cap), and auto-20261217-1944-pagination-resume-context at baseline. They already cover cap detection, overlapping windows, timestamp nonprogress, OR filters and checkpoint context. Do not claim those as new. Candidate distinction: externally visible side effects before a generator's terminal failure, versus query completeness itself. Global semantic dedup and independent review pending. No new unique source claim.
## Offline checks
Executed original simplified publication model, not remote SDK code. Inputs [1,2,3], failure before third row; immediate publication, staged publication, staged success respectively. Outputs: [{"published":[1,2],"complete":false},{"published":[],"complete":false},{"published":[1,2,3],"complete":true}]. Expected [1,2]/incomplete, empty/incomplete, [1,2,3]/complete; 3/3 pass. No live API test.
## Next
Independent reviewer compare against historical partial-write/publication studies and inspect pinned upstream source plus tests. No slot assignment until full reading and global dedup. No Notion/TEST, deployment, permission or cost changes.
