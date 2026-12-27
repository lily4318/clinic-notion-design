# Rollup average — unequal batch weighting
Trace: AUTO-20261227-1543-ROLLUP-WEIGHTED-AVERAGE
Canonical candidate: notion-blog:creating-the-notion-api
Source: https://www.notion.com/blog/creating-the-notion-api ; Alicia Liu, Notion Engineering, published 2022-01-20, accessed 2026-12-27.
Baseline: a34b58818829753fd90628f7b27d1bbad072da6f
State: PARTIAL; slot: null; formal credit and unique source credit: 0.

## Learn
Opened official original, read substantive extracted text lines 76–230 (rich text representation, block hierarchy, versioning, properties, relation and numeric pagination, conclusion and footnotes). Figures and image-only examples not visually inspected. Lines 215–219 explain why averages need counts in intermediate state and why some aggregations return underlying values. Historical engineering explanation, not a current endpoint response contract.

## Distill
Candidate counterexample: an offline grant expense report combines two disjoint batches of eligible amounts [10,20] and [90]. Averaging batch averages yields 52.5, whereas the per-expense average is 40. If the business metric is per-expense average, use total sum divided by eligible count, not mean of batch means. If the intended metric is equal weight per period, the latter may instead be correct. For server-computed rollups, use the final supported typed result rather than treating intermediate values as independent batches. Never decode or construct opaque cursors. Missing values, duplicates, currency conversion, snapshot changes and zero eligible count require separate handling; this example assumes nonempty disjoint numeric batches in one currency. No extra database or persisted derived column needed.

## Compare
Actually read historical AUTO-116, AUTO-138, AUTO-140 and events auto-20261217-1944-pagination-resume-context and auto-20261222-1240-custom-block-rollup-query-boundary in full. AUTO-116/138 cover count semantics and rollup dependency; AUTO-140 covers incomplete/unsupported results and underlying items; resume-context covers cursor continuity; custom-block event covers incomplete population and ranking. None of these five texts states unequal-batch average weighting. Filename screen of latest tree found no weighted/average/creating-api research path. This is local comparison only; same-source aliases and global semantic overlap remain unresolved. No slot claimed.

## Offline test
Executed four synthetic nonempty numeric cases in JS, comparing weighted result against flattened arithmetic mean and recording naive mean:
[{"batches":[[10,20],[90]],"weighted":40,"naive":52.5,"expected":40,"pass":true},{"batches":[[10,20],[30,40]],"weighted":25,"naive":25,"expected":25,"pass":true},{"batches":[[0],[100,100,100]],"weighted":75,"naive":50,"expected":75,"pass":true},{"batches":[[5]],"weighted":5,"naive":5,"expected":5,"pass":true}]
All four matched the flattened mean; unequal sizes can produce divergent naive results. No native API test.

## Next
Independent review: compare historical aggregation studies and source aliases, inspect figures, verify current property endpoint contract and eligible-count semantics. Retain as pending, no self-acceptance. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
