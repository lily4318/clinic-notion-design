# Independent review — SDK stream partial publication
Date: 2026-12-28 12:13 Asia/Taipei
Status: PARTIAL; slot: null; formal credit: 0.
Reviewed event: docs/notion/research/v2/events/auto-20261228-1045-sdk-stream-partial-publication.md
Baseline: 3a6cc702e3be094706dd2af6b54869f3d27a9859
Source: https://github.com/makenotion/notion-sdk-js/blob/main/src/helpers.ts and https://developers.notion.com/guides/data-apis/query-large-data-sources (accessed 2026-12-28; upstream revision unpinned).
Independent source inspection: the generator yields unseen rows inside the response loop, before testing window advancement after pagination. The collector consumes the generator before returning. This supports the event's late-failure claim. No full-file or upstream test-suite coverage claimed.
Additional boundary: normal generator termination is not sufficient evidence of full consumption if the consumer deliberately breaks early. For example, a consumer reads two of three grant rows, breaks after a preview limit, then publishes their sum as the complete ledger. No exception occurs. A complete-ledger consumer must exhaust the iterator without early exit; preview consumers may stop early but must label their output partial. Staging alone does not solve early termination. This is a source-level inference, not a native test.
Local comparison: the reviewed event covers terminal exceptions and staged publication, not deliberate early exit. No new canonical source or slot claimed; same-source review filenames checked before creation. Global semantic dedup and comparison with older publication studies remain pending.
Next: inspect pinned upstream implementation/tests and compare early termination with existing pagination/partial-output events. No production, TEST, permissions, deployment or cost changes.
