# Markdown retrieval — bounded unknown-ID inventory
Trace: AUTO-20261225-1444-MARKDOWN-UNKNOWN-ID-CAP
Canonical ID: notion-dev:reference/retrieve-page-markdown (AUTO-160, existing source)
Source: https://developers.notion.com/reference/retrieve-page-markdown
Publisher: Notion; accessed 2026-12-25; publication date not displayed; API 2026-12-01.
Baseline: 811f1e7e56712099f1290ea82db2b48476a316b1
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Switched away from webhook after two zero-delivery rounds. Read official returned lines 111–735 including language examples, error schemas, use cases, unknown blocks, query and response fields. Collapsed warning attributes and visual completeness not verified. Lines 611–620 describe unknown blocks and recovery; lines 717–725 specify a maximum array length of 100 for unknown_block_ids. The contract does not specify behavior when more than 100 blocks are unknown. Do not invent pagination or claim silent omission is observed.

## Distill
A bounded recovery-ID array is not evidence of an exhaustive inventory of all missing content. Synthetic counterexample: an offline documentation reader sees truncated=true and exactly 100 IDs, successfully recovers all 100, and declares the original page complete solely because its local queue is empty. The schema alone does not justify this conclusion: the original unknown set could be larger, and unsupported types need a different read path. This is an epistemic counterexample, not an assertion that Notion actually returns an incomplete ID list. Preserve unresolved completeness unless independently reconciled with an appropriate block traversal or other authorized evidence. Use existing read metadata and transient queue, not a redundant business database. Applies to completeness-sensitive documentation reads, not ordinary partial previews. No live API calls or permission changes.

## Compare
Read AUTO-160, auto-20261216-1643-markdown-v1-rejection, auto-20261221-1845-export-markdown-callout-html in full. AUTO-160 already covers truncation, unknown causes, retries and unsupported types; version event covers migration; export event covers HTML representation. Candidate delta is specifically the documented 100-ID bound and insufficiency of local queue exhaustion as a completeness proof. No claim of global novelty. Latest related filename check: docs/notion/research/notion-deep-study-auto-20261124-0036-retrieve-page-markdown.md; docs/notion/research/notion-deep-study-auto-20261124-0142-update-page-markdown.md; docs/notion/research/v2/events/auto-20261216-1643-markdown-v1-rejection.md; docs/notion/research/v2/events/auto-20261221-1845-export-markdown-callout-html.md. No slot claimed; target absent at prewrite check.

## Next
Independent reviewer: inspect schema bound and related historical recovery/completeness counterexamples, verify whether this distinction is genuinely new; reconcile with block traversal documentation. Global semantic dedup, independent acceptance and native behavior verification pending. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
