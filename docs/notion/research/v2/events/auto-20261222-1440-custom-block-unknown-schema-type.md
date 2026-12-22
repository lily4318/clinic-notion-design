# Custom block schema — unknown type isolation
Trace: AUTO-20261222-1440-CUSTOM-BLOCK-UNKNOWN-SCHEMA-TYPE
Canonical candidate: notion-custom-blocks:reference/data-sources
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: debd80135087a2b7b4b1e02e31551fd0922f054c
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Previous stale-error candidate is redundant with auto-20261219-1040-custom-block-query-stale-error (full record read). Switched to Data sources original, 267 lines; read substantive lines 21–260, declarations, metadata, row operations, grants and schemas. Visual completeness not certified. Lines 235–255 describe schema types; line 252 specifies an unrecognized property is represented by an unknown type with originalType and name, indexed by raw property ID, while supported definitions remain available.

## Distill
Synthetic grant ledger: a newly introduced optional column has an SDK-unknown type while approved amount and expense remain supported number columns. An exhaustive parser that rejects the entire schema on the unknown column unnecessarily disables a valid balance display. Isolate unsupported columns by raw ID, preserve original type for diagnostics, and continue only features whose required definitions are recognized. If approved amount itself becomes unknown, suppress the authoritative balance rather than coerce it to zero. No extra business database or column needed. This is metadata forward compatibility, not proof that unknown values are readable/writable, nor that all known fields are authorized or complete. No native test.

## Compare
Full historical records read: stale-error, row-reference-rebinding, query-options-snapshot, relation-target-ambiguity, property-mapping-null, manual property-object verification. Prior mapping-null concerns missing semantic mappings, relation ambiguity concerns target resolution, verification concerns operation capability; none of those specific counterexamples is the isolation of an unknown schema type. Additional latest-tree targeted full-text screening: docs/notion/research/notion-deep-study-auto-20261123-0936-retrieve-data-source-schema-permissions.md; docs/notion/research/notion-deep-study-auto-20261123-1742-forms-schema-sharing.md; docs/notion/research/notion-deep-study-auto-20261124-0436-retrieve-data-source-schema-permissions.md; docs/notion/research/v2/events/auto-20261218-0443-update-schema-size.md; docs/notion/research/v2/events/auto-20261219-0640-layout-reset-schema.md; docs/notion/research/v2/events/auto-20261221-0638-custom-block-property-mapping-null.md. No exact unknown-type mechanism match in this targeted set; global semantic dedup and independent acceptance pending. Same canonical source, no slot claimed.

## Next
Independent review of forward-compatible schema parsing against historical schema and unknown-enum studies; verify visual completeness. Reject if redundant. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
