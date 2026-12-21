# Initialization original recovery and setup versus operation readiness
Trace: AUTO-20261222-0444-CUSTOM-BLOCK-INIT-ORIGINAL-RECOVERY
Canonical candidate: notion-custom-blocks:reference/initialization (existing source)
Source: https://developers.notion.com/custom-blocks/reference/initialization
Publisher: Notion; accessed 2026-12-22 Taiwan; author/update date not displayed.
Baseline: e1f85acc531e2e62328ffe6dfa4826e783fc6bd2
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Direct original opened successfully, resolving the direct retrieval gap in auto-20261220-2142-custom-block-first-init-readiness. Read all substantive returned lines 21–90 of 97, including API signatures, argument table, both examples, readiness modes, setup values, operation timing, iframe restriction and related API links. No substantive images or videos surfaced in extraction; visual completeness not certified. Lines 78–81 distinguish operations before initialization, during initialization and after setup. Line 84 specifies top-level browser initialization rejection.

## Distill
Reference construction does not establish operational readiness. A synthetic grant dashboard constructs a page reference before starting setup and immediately attempts a read; the operation returns not_initialized. If setup is already underway, the operation instead waits and may return a setup error. After setup succeeds the read still has its own result. Do not classify all three as missing grant data or blindly retry a read without starting setup. Keep a single initialization owner and distinguish setup errors from operation results using existing SDK states, not a new business database or persistent readiness field. This is a design inference, not a native test. First-call readiness selection is already recorded and not claimed as new.

## Compare
Latest main filename screening and full reads of docs/notion/research/v2/events/auto-20261217-1944-pagination-resume-context.md; docs/notion/research/v2/events/auto-20261219-1040-custom-block-query-stale-error.md; docs/notion/research/v2/events/auto-20261220-2142-custom-block-first-init-readiness.md; docs/notion/research/v2/supervision/20261218-auto45-contextual-cue-review.md. The earlier initialization event explicitly covers first-call policy and setup versus data success; this follow-up primarily closes its direct-original retrieval gap, with the before-start versus in-flight operation distinction a candidate refinement, not certified independent novelty. No formal slot occupied by this event. Global semantic dedup and independent acceptance pending.

## Next
Independent reviewer should combine this evidence with the earlier candidate rather than count two readings for the same slot; verify media completeness and assess whether operation timing adds genuine novelty. No native test or Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
