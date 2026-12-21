# Custom block combined archive and property mutation grants
Trace: AUTO-20261222-0237-CUSTOM-BLOCK-ARCHIVE-COMBINED-GRANTS
Canonical candidate: notion-custom-blocks:reference/data-sources
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: 97becf439f3c3cd00d7b4119ea8a0424e185103d
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, read substantive lines 21–260 of 267, including API types, binding states, metadata, row references, write example, grants and schemas. Visual completeness not independently established. Grant table lines 225–231 distinguishes property update, archive-only update, and combined archive plus property/icon/cover update; the last requires both page.update and page.archive.

## Distill
Synthetic grant ledger: closing a completed grant changes its review status and archives its row. A block with archive grant alone can satisfy the grant requirement for archive-only operation, but not for a combined status and archive update. Conversely update grant alone is insufficient for the combined operation. Check the intended operation against both existing grants; do not silently split the operation to circumvent a missing grant, or treat archive-only as successful completion of the review. No extra database or status field needed. Grant sufficiency is not proof of viewer access, atomicity, or mutation success; no live test or permission changes.

## Compare
Previous date-overlap candidate rejected as duplicate of auto-20261219-1440-custom-block-date-overlap (full read this run). Switched to Data sources. Full historical reads include AUTO-166 query cap and archive (read scope, not combined mutation), manual-20261211-property-object-verification-capability (operation-dependent schema/value eligibility), AUTO-145 and AUTO-164 schema permissions, auto-20261220-0842-custom-block-relation-target-ambiguity and auto-20261220-1442-custom-block-row-reference-rebinding. General operation-specific capability and access principles already known; candidate distinction is conjunctive grants for a single combined mutation. Latest tree screened archive/grant/capability and SDK filenames; global semantic dedup incomplete; no slot claimed.

## Next
Independent reviewer compare page mutation and grant historical aliases, verify visual completeness and decide novelty. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
