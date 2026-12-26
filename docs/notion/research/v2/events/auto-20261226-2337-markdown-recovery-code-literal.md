# Markdown recovery — literal placeholder false positives
Trace: AUTO-20261226-2337-MARKDOWN-RECOVERY-CODE-LITERAL
Canonical ID: notion-dev:reference/retrieve-page-markdown (existing AUTO-160)
Source: https://developers.notion.com/reference/retrieve-page-markdown
Publisher: Notion; accessed 2026-12-26; publication date not displayed; API 2026-12-01.
Baseline: 409b7c904d0c1f005a2be092851f84b139c4cb1b
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official original, returned lines 111–735 including examples, error schemas, use cases, unknown blocks, query and response fields. Lines 611–620 distinguish missing or inaccessible blocks from unsupported representations. The documentation describes unknown tags but does not specify a consumer parser or guarantee that a raw substring match identifies a real placeholder. Collapsed warning fields and visual completeness not verified.

## Distill
The previous candidate (unsupported representation despite no truncation) overlaps AUTO-160. Narrowed to a distinct consumer-side false positive: a technical handoff page contains a fenced code example of an unknown tag. A naive raw-text scanner classifies the example as missing content and unnecessarily blocks handoff or attempts recovery. Distinguish literal code from actual structural placeholder nodes using a format-aware parser; if syntax is ambiguous, retain uncertainty rather than silently ignore a possible gap. This is a hypothetical consumer bug, not observed Notion serialization behavior. No extra business database; use the existing reader. Applies to documentation containing examples, not a claim that all unknown tags are harmless.

## Compare
Read relevant current histories: docs/notion/research/notion-deep-study-auto-20261124-0036-retrieve-page-markdown.md; docs/notion/research/v2/events/auto-20261216-1643-markdown-v1-rejection.md; docs/notion/research/v2/events/auto-20261221-1845-export-markdown-callout-html.md; docs/notion/research/v2/events/auto-20261222-1440-custom-block-unknown-schema-type.md; docs/notion/research/v2/events/auto-20261225-1444-markdown-unknown-id-cap.md. Existing AUTO-160 covers unsupported blocks and missing data, cap event covers bounded recovery inventory, callout event covers consumer semantic loss, version event covers migration. No explicit literal-code false-positive rule found by targeted comparison; global semantic novelty unproven. No slot claimed; same source already exists.

## Offline illustration
[{"kind":"code","text":"<unknown url=\"example\"/>","expected":false,"actual":false},{"kind":"placeholder","text":"<unknown url=\"example\"/>","expected":true,"actual":true},{"kind":"paragraph","text":"ordinary text","expected":false,"actual":false}]
3/3 expected classifications in a synthetic preclassified-node model. This is not a Markdown parser test or native API test; node classification is assumed, not demonstrated.

## Next
Independent reviewer should verify literal syntax and escaping against Notion-flavored Markdown specification, test actual parser behavior on fenced and inline code, and assess semantic overlap. No formal recognition before full source coverage, global dedup and independent acceptance. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
