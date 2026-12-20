# Custom block first initialization fixes readiness mode
Trace: AUTO-20261220-2142-CUSTOM-BLOCK-FIRST-INIT-READINESS
Canonical candidate: notion-custom-blocks:reference/initialization
Source: https://developers.notion.com/custom-blocks/reference/initialization
Publisher: Notion; accessed 2026-12-20; author/publication/update date not displayed.
Baseline: 9c534679db881195a64ae959a8d817d64e5f74a7
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Official indexed source returned substantive text from API through Related APIs, including signatures, options table, examples, readiness, setup values and iframe restriction. Direct URL open failed; visual completeness and direct original retrieval not certified. Related React reference corroborates first-call behavior. No linked source counted as an independent reading.
## Distill
The first initialization invocation fixes automatic versus manual readiness; subsequent calls await the same setup rather than choosing a new mode. Manual readiness requires the intended first view to be in the DOM before notification. Setup resolution is not evidence that the first view has rendered or that its data reads succeeded.
Synthetic counterexample: a grant dashboard helper initializes with defaults before the main component requests manual readiness. The latter cannot retroactively select manual mode, so the intended reveal policy is not guaranteed. Choose one startup owner and pass its setup result to consumers; no new business database or readiness property is needed. Automatic readiness is appropriate when a loading view is intentional. Manual mode is not a guarantee of successful queries or native rendering performance.
## Compare
Read full auto-20261219-0840-custom-block-height-scope.md (shared saved height), auto-20261219-1040-custom-block-query-stale-error.md (query freshness), auto-20261220-0141-custom-block-canvas-preferences.md (appearance invalidation), auto-20261220-1142-custom-block-navigation-acceptance.md (navigation acceptance). General asynchronous-state distinctions overlap; first-caller selection of startup policy is a locally distinct mechanism. Latest filename screening for initialization/readiness/startup found no directly named competing event. No global semantic dedup or independent acceptance.
## Next
Obtain directly readable original and verify visual completeness; independently check historical startup and first-call policy overlap before assigning a slot. No native SDK test, Notion/TEST, deployment, permissions, private data, secrets or cost changes.
