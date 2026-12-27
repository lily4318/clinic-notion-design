# Median fallback must preserve the underlying population
Trace: AUTO-20261227-1743-ROLLUP-MEDIAN-BATCH-BOUNDARY
Canonical candidate: notion-dev:reference/property-item-object (existing AUTO-140 source)
Source: https://developers.notion.com/reference/property-item-object ; Notion Docs; individual author and update date not displayed; accessed 2026-12-27.
Baseline: 0c3692f04615630134bec66a96206e889f2a0dfb
State: PARTIAL; slot: null; formal credit 0; unique source credit 0.

## Learn
Opened original and read extracted lines 22–244, including common fields, response table, status examples, pagination and formula/rollup sections. Lines 242–244 distinguish aggregation functions that return underlying items (including median) from dependency-limit unsupported results with no usable value. Lines 203 and 211 require completing pagination. Cross-read endpoint reference lines 583–625, API version 2026-12-01. Interactive tabs and visual completeness not independently verified.

## Distill
Candidate new counterexample: a grant expense report requests median expenditure. For underlying numeric batches [1,2,3] and [100,101], the median of batch medians is 51.25, whereas the median of all five expenses is 3. Even weighting batch medians by batch size is not a general solution: median is an order statistic, unlike mean. If the endpoint supplies complete underlying values for an unsupported median aggregation, compute the global median over the eligible numeric population, preserving legitimate repeated amounts. Do not apply this fallback to dependency-limit unsupported responses with no usable data or incomplete/unauthorized populations. Empty population is not a measured zero. No new database or redundant property required; use existing report computation only if the business actually needs median. Exact Notion null handling and UI parity remain unverified.

## Compare
Read full AUTO-110, AUTO-126, AUTO-140, AUTO-141, AUTO-162 and auto-20261227-1643-rollup-null-vs-zero at baseline 0c3692f04615630134bec66a96206e889f2a0dfb. AUTO-140 already documents unsupported median and underlying items; do not claim that as new. Earlier records cover pagination, access errors and nullable results. The specific non-composability of median across batches is not explicit in these six texts. Prior weighted-average event addresses mean, not median. Local comparison only; global semantic dedup pending. No slot claimed.

## Offline calculation
[{"batches":[[1,2,3],[100,101]],"global":3,"batchMedian":51.25},{"batches":[[1,2],[3,4]],"global":2.5,"batchMedian":2.5},{"batches":[[0,0,0],[100]],"global":0,"batchMedian":50},{"batches":[],"global":null,"batchMedian":null}]
Synthetic arithmetic only; not native API testing. First case demonstrates failure, second coincidental equality, third unequal batch sizes, fourth empty population.

## Next
Independent review of median counterexample, population completeness and overlap with prior engineering article; verify native median semantics before any implementation. No self-acceptance. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
