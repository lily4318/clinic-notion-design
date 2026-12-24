# Deleted property recovery has a separate capacity budget
Trace: AUTO-20261224-2137-DELETED-PROPERTY-RECOVERY-BUDGET
Canonical candidate: notion-help:optimize-database-load-times-and-performance (existing source in performance-permissions-free-plan.md)
Source: https://www.notion.com/help/optimize-database-load-times-and-performance
Publisher: Notion; accessed 2026-12-24 Taiwan; author/revision date not displayed.
Baseline: 25a5b3a87b76d00351651dcb5b56d631046034de
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, read substantive text lines 84–204 of 295: performance, linked views, reference chains, filters, row and schema limits, deleted properties. Two images at lines 159 and 198 not visually verified. Lines 168–179 describe active schema size; 180–196 describe recoverable deleted properties and a separate 1.5MB trash ceiling, beyond which permanent deletion is needed; permanent deletion is irreversible.

## Distill
Reducing active schema size does not imply unlimited reversible schema cleanup. Synthetic case: an annual grant ledger has obsolete fields with historical values. A designer removes fields in stages, assuming all can be restored indefinitely. If deleted-property storage reaches its documented ceiling, further cleanup may require irreversible deletion. Do not treat a recoverable deletion as an unlimited backup mechanism. First distinguish unused display fields from genuinely obsolete schema; hide fields when presentation alone is the problem. Before irreversible cleanup, establish whether historical values are required and whether recovery is still available. No additional business database or redundant fields needed. The source does not establish byte accounting per deleted property, retention duration, automatic eviction, or whether restoring a field will exceed the active schema limit. No native test or actual deletion.

## Compare
Read full historical performance-permissions-free-plan.md (same source, performance and view design), notion-deep-study-auto-20261122-0635-database-properties-limit.md (500-property ceiling and display semantics), and auto-20261224-1844-property-access-restore-boundary.md (content restore versus access policy). Their explicit cases do not address the separate deleted-property storage ceiling. Chart source was opened and compared against four chart-related records; switched to performance source to avoid piling up same-source chart candidates. Latest tree screened relevant filenames before write; no matching named event. Global semantic coverage and aliases unresolved; no slot claimed.

## Next
Independent reviewer verify the trash ceiling and historical schema deletion aliases, inspect source images and assess novelty. No Notion/TEST, deployment, permission, personal data, secrets or additional fees.
