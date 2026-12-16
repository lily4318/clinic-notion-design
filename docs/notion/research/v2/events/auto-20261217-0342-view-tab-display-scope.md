# View tab display — personal and database-local scope
Trace: AUTO-20261217-0342-VIEW-TAB-DISPLAY-SCOPE
Canonical candidate: notion-help:views-filters-and-sorts (existing source)
Source: https://www.notion.com/help/views-filters-and-sorts
Publisher: Notion; accessed 2026-12-17; author/update date not verified.
Baseline: 3f389463842720527bf8d58317f1468742d4d4a3
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened original, read returned lines 82–290 of 395. Lines 125–128 describe tab display modes (icon, text, both) and explicitly restrict the change to the individual and database. Lines 196 and 243 distinguish personal filters/sorts from those saved for everyone. Images, videos and remaining sections not fully inspected.

## Distill
Tab presentation has a narrower scope than shared view configuration: even a designer's correctly configured shared filter does not make their icon/text tab presentation shared. Synthetic counterexample: a grant administration guide instructs staff to select the tab by its text label after the designer switches from icon-only to text-only; a second operator may still see only icons, and the designer's screenshot cannot establish the second operator's presentation. Use stable view names and direct view links where appropriate, and describe alternate tab presentations; no new database or property needed. This concerns presentation only, not filter results, permissions, tab renaming, or whether preferences synchronize across devices. No native UI test.

## Compare
Actually read historical AUTO-133 (notion-deep-study-auto-20261122-2042-view-filter-personal-vs-shared.md) and auto-20261217-0040-database-search-minimum-pages.md. AUTO-133 already covers personal filter/shared state and per-view configuration; do not claim that general distinction as new. Its examples concern rows, filters, properties and page opening, not tab icon/text presentation or database-local display preference. The latter is the narrower candidate delta, not proven globally novel. The search event concerns page-count threshold, not tab display. Latest tree screened for directly named related events and target path; no slot claimed; global semantic dedup and independent acceptance pending.

## Next
Independent reviewer should determine whether the narrower presentation counterexample is sufficiently distinct from AUTO-133, and inspect source media and remaining sections. No formal/TEST Notion, deployment, permissions, personal data, secrets or costs changed.
