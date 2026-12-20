# Custom block property mapping — null is not schema absence
Trace: AUTO-20261221-0638-CUSTOM-BLOCK-PROPERTY-MAPPING-NULL
Canonical candidate: notion-custom-blocks:reference/data-sources
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; author, SDK version and update date not displayed; accessed 2026-12-21.
Baseline: 4c8fe9b29cd5c91d07cd73b8e1dc39097bcbbe73
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, 267 lines; read substantive text 21–260 including declarations, tables, examples, binding, row operations, grants and schema. Visual completeness not independently verified. Lines 137–165 distinguish semantic-key lookup from raw-ID lookup: an unmapped key can reflect absent mapping, a hidden column or deletion; the ID-indexed map also includes definitions without manifest mappings.

## Distill
Synthetic grant ledger: the approved-amount number column already exists and is visible, but the custom block's approvedAmount key was never mapped. A repair routine sees null from getPropertyByKey and creates a second amount column. Instead inspect the delivered ID-indexed definitions and, when the intended existing identity is known, distinguish a visible unmapped definition from missing evidence. If neither lookup yields a definition, keep the cause unknown; do not infer deletion, create a column, or change access. A matching display name alone does not establish identity. This applies to SDK source metadata, not row values or REST schema completeness. No additional business fields are justified.

## Compare
Read current same-source row-reference rebinding event and manual property-object verification event; the former concerns saved row scope after rebinding, the latter schema-create versus value-write capability. Also read current related historical records: docs/notion/research/notion-deep-study-auto-20261123-0936-retrieve-data-source-schema-permissions.md; docs/notion/research/notion-deep-study-auto-20261124-0436-retrieve-data-source-schema-permissions.md; docs/notion/research/v2/events/auto-20261220-0842-custom-block-relation-target-ambiguity.md; docs/notion/research/v2/events/auto-20261220-1442-custom-block-row-reference-rebinding.md. General access-versus-absence and schema visibility principles overlap; only the semantic-key versus raw-ID metadata distinction and duplicate-column counterexample are proposed for review. No global semantic dedup or independent acceptance. No slot claimed.

## Next
Independent review against historical schema visibility and mapping studies; verify visual completeness and source aliases. No native SDK test performed. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
