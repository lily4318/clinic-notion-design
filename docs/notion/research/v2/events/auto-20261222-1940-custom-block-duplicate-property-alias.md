# Custom block update — semantic aliases collide at raw property identity
Trace: AUTO-20261222-1940-CUSTOM-BLOCK-DUPLICATE-PROPERTY-ALIAS
Canonical candidate: notion-custom-blocks:reference/errors
Source: https://developers.notion.com/custom-blocks/reference/errors
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: f53403df4c97acae9dce19f46ad8ebf587a18704
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened Data sources original lines 21–260; previous unresolved-target candidate overlaps auto-20261220-0842-custom-block-relation-target-ambiguity (full read), so switched to Error handling original, 126 lines, substantive lines 21–119 read including declarations, all error tables, initialization, completion and save failures. Visual completeness not certified. Lines 78–88 distinguish nonretryable local update errors: property_id_mismatch and duplicate_property; the latter occurs when multiple keys resolve to one raw property ID.

## Distill
Synthetic grant ledger: a block assembles a single update with approvedAmount=100 and revisedAmount=120, assuming two distinct semantic keys imply distinct columns. If both resolve to the same raw property ID, the SDK documents duplicate_property rather than a valid two-column update. Even equal proposed values do not establish two independent destinations. Resolve intended identities before constructing the update, reject ambiguous conflicting intent, and use a single entry only when business semantics explicitly establish one intended write. Do not silently pick the last value, retry unchanged, or add a redundant database. Conditional example, not proof the configuration UI permits every alias arrangement. This is SDK local update validation, not REST behavior or a guarantee of remote write success.

## Compare
Full records read: auto-20261220-0842-custom-block-relation-target-ambiguity (target binding ambiguity), auto-20261222-1440-custom-block-unknown-schema-type (unknown schema isolation), auto-20261221-0638-custom-block-property-mapping-null (missing mapping), auto-20261221-2344-custom-block-queued-write-incomplete (uncertain earlier write and skipped later write), manual-20261211-property-object-verification-capability (schema versus write capability). General identity and operation-specific validation overlap; candidate distinction is multiple semantic keys colliding inside one update, with explicit nonretryable error. Latest tree filename screening for duplicate-property/property-alias and queued-write; no exact candidate filename. Global semantic dedup and independent acceptance pending. No slot assigned.

## Next
Independent review against historical identity/mapping and error studies; verify visual completeness. No native SDK test. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
