# Dashboard filter coverage is not universal
Trace: AUTO-20261231-0640-DASHBOARD-FILTER-COVERAGE
Actor: research-auto
Canonical candidate: notion-help:dashboards
Source: https://www.notion.com/help/dashboards
Publisher: Notion; accessed 2026-12-31; author and publication/update date not displayed.
Baseline: 17e1726f7c86e30ee55fe7e1e25db16e38d845a0
State: PARTIAL; slot: null; formal rounds: 0; new unique sources: 0.

## Learn
Opened official original, read substantive text lines 84–380 including creation, widgets, arrangement, filter persistence, global filters, mode table, shared view changes, permissions, performance, layout examples and FAQ. Images at lines 117, 202, 216, 257, 292 not visually inspected. No native test.
Lines 219–228 establish that cross-source filtering applies only to widgets whose underlying views include the relevant property. Lines 204–205 distinguish local view-mode filter/sort changes from shared saving with edit access.

## Distill
Candidate counterexample: a synthetic grant dashboard shows awarded 100,000 for period A and expenses 30,000 for A plus 40,000 for B. If only the award widget supports the period filter, selecting A can leave the expenses widget showing 70,000. Subtraction yields 30,000 rather than the intended 70,000 balance. These are hypothetical numbers, not a native test. A global control is not proof of consistent reporting scope. Check applicability per widget and use existing period relations/properties when supported; otherwise explicitly label the unfiltered widget or omit it from the period-specific comparison. No new database by default. Do not infer that matching property names alone guarantee compatibility, that hidden properties are excluded, or that filters enforce access control. Local filter persistence is not a shared reporting configuration.

## Compare
Read full auto-20261220-0439-delete-dashboard-widget-cascade.md at baseline: concerns deletion and affected view identities, not filter coverage. Latest tree filename scan for dashboard/global-filter research found that event only; other aliases and historical content may overlap. Prior unsaved candidate from 05:42 is intentionally completed here, not a second independent reading claim. No global semantic dedup or independent acceptance.

## Next
Independent reviewer compare historical filter/view and dashboard aliases, inspect original images and verify applicability semantics. Keep pending, no slot assignment. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or extra cost changes.
