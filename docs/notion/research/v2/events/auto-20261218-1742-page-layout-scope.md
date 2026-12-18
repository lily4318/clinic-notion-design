# Database page layout scope versus view scope
Trace: AUTO-20261218-1742-PAGE-LAYOUT-SCOPE
Canonical candidate: notion-help:layouts
Source: https://www.notion.com/help/layouts
Publisher: Notion; accessed 2026-12-18 Taiwan; author/update date not displayed.
Baseline: dbb65842378298de0ec26545352ec9e0c4c5a151
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, substantive text lines 82–227 of 325, including builder, heading, property group, details panel, structure, settings, apply/reset and module movement. Lines 94–97 and 191–195 establish database-wide page layout scope, including new pages. Lines 144–146 describe relocation of properties rather than duplication; lines 220–225 specify immovable elements and relation panel limitation. Images linked at 92,100,126,180,196,200,218,227 not visually inspected; no full-media claim. Companion official view guide https://www.notion.com/help/views-filters-and-sorts confirms per-view settings and opening modes (supporting excerpt only).

## Distill
A view-specific property display and a database-wide record-page layout are different configuration scopes. Synthetic counterexample: a grant register has two linked views, one for intake and one for review. A designer changes the record-page layout while previewing an intake record, expecting review records to retain a different arrangement. Applying the layout affects both sets and future records, even though their view columns remain independently configured. Do not create duplicate databases merely to achieve different column displays. Keep one source, independent view columns, and a shared record layout; if genuinely distinct record layouts are mandatory, explicitly document the native limitation before considering alternatives. A different page-opening mode is not a separate page layout. This is a presentation constraint, not a permission boundary or proof of native implementation. Relation placement restrictions also constrain a proposed shared layout; do not assume every module can be moved to the side.

## Compare
Read historical AUTO-133 view-filter-personal-vs-shared, auto-20261217-0040-database-search-minimum-pages, manual-20261211-minimum-sufficient-design and subsidy-minimum-design-review-2026-10-25. Existing per-view independence, page-opening modes, shared source and minimal columns are not new. The specific counterexample is the mistaken scope of applying record-page layouts across independently configured views; not explicitly stated in these four texts. Latest tree filename screening found no directly named layout-scope event; canonical aliases and global semantic dedup remain pending. No slot claimed.

## Next
Independent review of scope and historical overlap; inspect linked images before full-reading claim. No native Notion test, no formal/TEST writes, deployment, permission, personal data, secrets or cost changes.
