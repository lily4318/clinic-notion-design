# Guest rendering differs between layout tabs and embedded views
Trace: AUTO-20261223-2245-TABBED-GUEST-RENDERING
Canonical candidate: reddit:1xck1zl
Source: https://www.reddit.com/r/Notion/comments/1xck1zl/tabs_in_database_page_layouts_are_hidden_for/
Author: u/Jaeger1987; published 2026-10-22; accessed 2026-12-23.
Baseline: 9834c0ecb8ab65e7f8dfc31d6407b5b1c5bc6855
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened original thread, read all substantive post and four comments (lines 16–97 of 378); remainder is navigation and unrelated recommendations. No substantive attached media in post; visual completeness not independently certified. Author reports guest with individual parent-page access and access to referenced source databases sees embedded linked views but not additional layout tabs. Author later reports a column-permission workaround; other commenters offer differing explanations, not independently established. Official https://www.notion.com/help/layouts confirms database-wide layout scope; supporting excerpt only, does not confirm guest behavior.

## Distill
Rendering equivalence is not guaranteed between layout tabs and linked views inside page content, even when source access is held constant, according to this report. Synthetic counterexample: two dummy grant pages A and B, guest authorized only A and a synthetic referenced ledger. Compare the same filtered ledger in a layout tab versus embedded content on A, with unchanged grants; record whether each renders and whether B remains inaccessible. A missing tab is not evidence of absent ledger data or successful security isolation. Prefer an existing authorized content entry point if verified; never widen parent database access merely to restore a tab. Filters and hidden tabs are not security boundaries. No claim that the reported behavior is universal, current, intended, or a confirmed bug; no live test or permission change. The reported workaround is not a recommendation.

## Compare
Read full events auto-20261218-1742-page-layout-scope and auto-20261219-0640-layout-reset-schema, plus historical AUTO-106 sharing-permissions and AUTO-115 sharing-permission-inheritance. Existing database-wide layout, view independence, broadest grant, and source/row access distinctions are not new. The specific paired rendering comparison with unchanged source access is not explicit in these four documents. Latest tree screened layout/tabbed/guest/sharing/permission filenames; no same-source named event or target collision found. Global semantic aliases and dedup not complete; no slot claimed.

## Next
Independent reviewer verify thread and official current documentation, compare remaining historical permissions material and canonical aliases. Native reproduction only under separate explicit authorization, using synthetic data. No Notion/TEST, deployment, permission, private data, secrets or cost changes.
