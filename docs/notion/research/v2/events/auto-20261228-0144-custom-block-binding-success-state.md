# Custom block binding — successful resolution is not availability
Trace: AUTO-20261228-0144-CUSTOM-BLOCK-BINDING-SUCCESS-STATE
Canonical candidate: notion-custom-blocks:reference/data-sources (existing source)
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; author, SDK version and publication/update date not displayed; accessed 2026-12-28.
Baseline: 70dca2c34bdec3e8403572cb7d5140c1d7107c2f
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original 267 lines; read substantive lines 21–260 including declarations, binding, metadata, row references, writes, grants and schemas. Visual completeness not independently certified. Lines 49–55 and 107–117 distinguish successful resolution with available, not_bound or unavailable states; loading is a subscription state. Lines 76–78 distinguish setup from access; lines 93–106 describe timeout and subscription.

## Distill
Synthetic grant dashboard: a configuration wizard receives status success with type not_bound, and marks the required expense source configured. Another instance receives success with unavailable, and incorrectly instructs the user to bind a new source, although a binding already exists. A successful resolution is a successful answer about binding state, not proof of a usable source. Branch on both discriminants: not_bound indicates missing assignment; unavailable indicates existing but unavailable binding; available permits metadata lookup, not guaranteed row access; error leaves resolution uncertain. Keep this transient classification in the existing UI, no new database or permissions changes. Do not infer the cause of unavailable or suggest replacing the source automatically. This is SDK binding metadata, not REST behavior.

## Compare
Read full row-reference-rebinding (20261220-1442), property-mapping-null (20261221-0638), duplicate-property-alias (20261222-1940), relation-target-ambiguity (20261220-0842), unknown-schema-type (20261222-1440), query-stale-error (20261219-1040), first-init-readiness (20261220-2142). Prior work covers current row scope, missing column mapping, alias collision, unresolved relation targets, unknown schema, stale rows and initialization readiness. General success-versus-readiness overlaps; candidate distinction is two successful negative binding states requiring different UI handling, before row queries. Latest tree screened for binding-state, binding-success, not-bound and related names; no exact target or competing named event. Local comparison only; global semantic dedup and independent acceptance pending.

## Offline classifier
[
  {
    "status": "success",
    "type": "available",
    "expected": "READY",
    "actual": "READY"
  },
  {
    "status": "success",
    "type": "not_bound",
    "expected": "CONFIGURATION_MISSING",
    "actual": "CONFIGURATION_MISSING"
  },
  {
    "status": "success",
    "type": "unavailable",
    "expected": "UNAVAILABLE",
    "actual": "UNAVAILABLE"
  },
  {
    "status": "success",
    "type": "loading",
    "expected": "WAIT",
    "actual": "WAIT"
  },
  {
    "status": "error",
    "type": null,
    "expected": "UNKNOWN",
    "actual": "UNKNOWN"
  }
]
5/5 expected outputs. Synthetic classifier only; no SDK execution.

## Next
Independent review of overlap with initialization and binding studies, visual completeness and source aliases. Merge or reject if redundant. No slot claimed; no Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
