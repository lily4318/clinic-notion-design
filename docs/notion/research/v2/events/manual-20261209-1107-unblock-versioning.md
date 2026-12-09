# MANUAL-20261209-1107-UNBLOCK-VERSIONING
- Canonical candidate: notion-api:versioning
- Original: https://developers.notion.com/reference/versioning
- Publisher: Notion; individual author and publication/update date unknown.
- Accessed: 2026-12-09 Asia/Taipei. Baseline main: b78b7a38257d95c34125381dec26e58abf27a482.
- Scope: rendered HTML lines 21–101 (version header, incompatible/additive changes, links, opaque cursors, error codes, rate limits, ordering, unknown response fields, beta flags, SDK FAQ). Both code examples and JSON examples inspected; no substantive media apparent in retrieved rendering. Two inline latest-version values in lines 27/67 absent from extraction; sample headers show 2026-12-01 but missing fields not reconstructed as direct evidence. PARTIAL; no assigned R slot, no certification, no global uniqueness claim.
- Strategy: switch away from five pending status-codes events after repeated zero deliveries. Preserve actual candidate and test event persistence before attempting more sources.

## Evidence and counterexample candidate
The versioning page describes beta flags as opt-in, with revision-specific contracts and rejection of obsolete/invalid flags; an older revision may cease to work without changing the main API version. A testable distinct candidate: a synthetic integration has the same API version in both workers but one worker retains an obsolete beta flag after the other has been updated. A scheduler retries only the rejected worker without updating its flag; its task appears to fail intermittently although the common API version matches. Check per-worker beta flags and classify invalid/obsolete revision separately from transient errors before retry; do not assume the real clinic uses betas. Negative control: both workers use the valid flag or neither uses an opt-in endpoint; no beta-revision mismatch is predicted. Research hypothesis only, not a live test.
The source also discusses opaque cursors and version-independent additive fields; prior cursor/SDK migration evidence overlaps, so those are not submitted as novel.

## Bounded historical comparison
- notion-deep-study-auto-20261121-1739-api-pagination.md @ fd97e931c0d5ed3aa170b1240f0425a3c00e75f8: cursor continuity and incomplete pages, not beta revision mismatch.
- notion-deep-study-auto-20261123-0843-data-source-query-migration.md @ 7cbd9b6b5e7303ca663cb14f50964e7c658e0817: endpoint migration and old/new IDs, not beta flag skew.
- notion-deep-study-auto-20261124-0740-legacy-retrieve-database-version-boundary.md @ 8550326f0edc7584c67e12733aedc633d15e6a90: SDK/header/schema mismatch overlaps at general version compatibility level; beta flag revision-specific failure remains only a candidate, not proven novel.
- Latest triage has five status-codes and one request-limits candidates, no assigned accepted slot. Global historical coverage 66/186; semantic alias and novelty review incomplete. Independent reviewer not performed.
- New partial original read: 1; full certified reading: 0; new unique accepted source: 0; certified rounds: 0; 10/10: 0.
- No production data or changes, no fees. Research evidence only. Next: confirm missing inline values from original representation, complete historical and semantic review, then independent acceptance. Remote write/verification must be checked externally, not asserted by this event itself.
