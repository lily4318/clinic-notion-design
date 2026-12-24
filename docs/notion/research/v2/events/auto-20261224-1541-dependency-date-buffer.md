# Dependency date shifting — buffer versus fixed deadline
Trace: AUTO-20261224-1541-DEPENDENCY-DATE-BUFFER
Canonical candidate: notion-help:tasks-and-dependencies
Source: https://www.notion.com/help/tasks-and-dependencies
Publisher: Notion; accessed 2026-12-24; update date not displayed.
Baseline: 7082beb712f7ec2c0b493876387ac97cfeb2fd44
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened original and read substantive text lines 84–220, covering sub-item enablement, display/filter, migration, duplication/deletion, nesting, restricted pages and dependency settings. Intro image and settings icons not visually inspected. Lines 198–205 distinguish overlap-triggered movement, gap-preserving movement and no automatic movement; weekend avoidance concerns shifted endpoints, not a guarantee of business-day lead time.

## Distill
Complete the unfinished 14:35 candidate rather than claim it as new relative to that report. A dependency relationship and a mandatory preparation interval are distinct constraints. Synthetic example: predecessor due on day 3, successor due on day 7, minimum gap four calendar days. If predecessor moves to day 5, overlap-only leaves a two-day gap in the non-overlap case; maintaining the gap moves successor to day 9. If day 7 is an external immutable deadline, neither outcome satisfies both constraints. No automatic movement preserves the deadline but does not resolve the gap violation. These are deductions from documented rules, not native execution; assume simple single-day tasks, weekend avoidance off.
Minimal design: retain one task database, use native gap preservation for movable schedules; for fixed external deadlines preserve the authoritative deadline and surface infeasibility rather than silently moving it. Add a distinct planned date only if the workflow actually needs both dates. Weekend avoidance alone does not establish holiday calendars or minimum working-day intervals.
## Compare
Read full auto-20261219-0144-subitem-move-integrity.md, auto-20261224-0140-subitem-copy-lifecycle.md, auto-20261224-0945-subitem-filter-layout-boundary.md: same canonical source, respectively migration, lifecycle and view filtering, not date constraints. Read supervision/20261224-auto88-s02-dependency-invalidation-partial.md: form answer invalidation, not task date scheduling. Latest tree filename check found 4 related research paths; no matching date-buffer event. All same-source events located by filename are unassigned slots. Historical generic filenames and aliases not exhaustively checked; global semantic dedup pending.
## Next
Independent review of source and historical scheduling studies, visual assets, and counterexample; reject if duplicate. No native Notion/TEST, deployment, permission, private data or cost changes.
