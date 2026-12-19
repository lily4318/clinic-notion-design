# Custom block People filter — exact group reference, not membership
Trace: AUTO-20261219-1240-CUSTOM-BLOCK-GROUP-EXACT
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries ; publisher Notion; accessed 2026-12-19; author/update date not displayed.
Baseline: 0c669a60be77b8cc27d108c8fb7d1c4610d79a09
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.
## Learn
Fresh original read, lines 20–226 of 312, including subscription, filter and sort sections; remaining text and visual completeness not certified. Lines 175–180 distinguish exact group references from individual membership; line 131 limits compound filters to AND, without OR or nesting. Group operands in actor filters likewise do not match individual members.
## Distill
Synthetic grant review queue: row A assigned directly to group G, row B to individual U who belongs to G, row C to unrelated V. A People contains G query matches A, not B or C. A team workload dashboard intended to include A and B cannot treat the group filter as membership expansion. Nor can it combine group and user conditions with AND to obtain their union. If team-wide reporting is required, first define whether direct group assignments or individual assignments are intended; reuse existing assignment data, and only if necessary merge separately supported queries by page identity with completeness checks. Do not assume a membership lookup is available, or add a redundant database by default. This is SDK filter semantics, not REST or authorization semantics; no live test.
## Compare
Read full AUTO-125 (REST typed filters and contains me), AUTO-133 (personal/shared view and nested UI filters), repeat-creator-filter (ownership versus provenance), SDK query-clamp and query-stale-error, plus three status/chart group events. Existing general filter and completeness principles overlap; exact group-reference versus member expansion and the SDK AND-only union trap are the candidate distinction. Latest tree filename screening found no matching group-exact event. Global semantic/alias dedup incomplete; same canonical source already has pending events, no slot assigned.
## Next
Independent review against People property historical aliases and original remaining lines/media; reject if redundant. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
