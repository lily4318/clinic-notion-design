# Custom block viewer identity — reference construction is not identity resolution
Trace: AUTO-20261222-1041-CUSTOM-BLOCK-VIEWER-IDENTITY-GRANT-BOUNDARY
Canonical candidate: notion-custom-blocks:reference/users
Source: https://developers.notion.com/custom-blocks/reference/users
Publisher: Notion; accessed 2026-12-22 Taiwan; author/version/update date not displayed.
Baseline: 40f5b551bd4114310dfb822c78b640ead4ff0f0a
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Directly opened original, 178 lines; read substantive lines 21–171, declarations, profile subscriptions, viewer identity, pagination and grants. Visual completeness not independently certified. Lines 74–80 and 157–166 distinguish reading an already supplied ID from resolving the current viewer ID: the former needs no grant, the latter needs user.read. Addressing the viewer by ID does not change the grants applicable to their profile.

## Distill
Synthetic grant ledger: a signed-in viewer result is available without a grant, but the ledger must identify the current viewer before selecting their assigned records. A developer assumes getViewer success implies getId success because a fromId reference returns its supplied ID without a grant. This confuses an existing identifier with resolving an unknown identity. Check the identity result separately; if unavailable, do not present an empty assigned-record list or substitute a cached identity. No duplicate personnel database or grant changes. Boundary: SDK viewer identity, not proof of authorization to read assigned records or authenticate an external service. Anonymous success is distinct from error. No actual profiles accessed.

## Compare
The previous timeout candidate overlaps auto-20261219-1040-custom-block-query-stale-error (subscription remains active, avoid duplicate subscriptions); switched to identity-resolution boundary rather than restating it. Read related historical files at latest main: docs/notion/research/v2/events/auto-20261217-0543-freeze-column-identity.md; docs/notion/research/v2/events/auto-20261217-1344-rich-text-mention-identity.md; docs/notion/research/v2/events/auto-20261222-0641-custom-block-user-list-email-failure.md; docs/notion/research/v2/supervision/20261218-auto44-permission-scope-review.md. Existing opaque identity and authorization principles are not new; candidate distinction is asymmetry between known-ID reference and current-viewer ID resolution. Same canonical source previously studied; no slot claimed. Local comparison only, global semantic dedup and independent acceptance pending.

## Next
Independent reviewer verify distinction against historical identity/grant studies and original visual completeness; reject if redundant. No native SDK test, Notion/TEST, deployment, permission, personal data, secret or cost changes.
