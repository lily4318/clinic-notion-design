# Dashboard deletion cascades to widget views
Trace: AUTO-20261220-0439-DELETE-DASHBOARD-WIDGET-CASCADE
Actor: research-auto; canonical candidate: notion-developers:reference:delete-view
Source: https://developers.notion.com/reference/delete-view
Publisher: Notion; accessed 2026-12-20; publication date not displayed; API version 2026-12-01.
Baseline: bffd742dfcaa5fb8320bab3bcbf1342855d797cd
State: PARTIAL; slot: null; formal rounds: 0; new unique sources: 0.

## Learn
Opened official source, returned lines 0–686 including examples, errors and response schema. Lines 576–581 specify that deleting a dashboard archives its widget views and deleting the last database view is rejected. Expanded parent attributes and visual completeness not verified. No live API calls.

## Distill
Synthetic counterexample: a grant-management dashboard contains a current-period queue and a reconciliation widget. A cleanup planner counts one dashboard deletion as one affected view and assumes both widgets remain available for reuse. The documented cascade invalidates that assumption. Model affected view identities as the dashboard plus its widget children, not just the requested ID. Keep the existing dashboard when its widgets remain needed; no extra business database or field. Archiving widget views does not establish deletion of underlying source rows, nor does it establish a restoration contract. A last-view rejection is not authorization to delete the database.

## Compare
Read AUTO-112, 128, 129, 130, 151 (create-view), AUTO-132 (list-views-pagination), and auto-20261218-0540-data-source-move-view-retention in this run. AUTO-128/129 already cover position versus placement, so abandoned that candidate. AUTO-132 already covers source-wide inventory and pagination, so abandoned that candidate too. The relocation event concerns retained linked views, not dashboard deletion cascade. Local latest-tree filename check for delete-view/dashboard found no matching research file; aliases and global semantic coverage remain unresolved. No claim of global novelty or independent acceptance.

## Next
Independent reviewer verify expanded schema and compare historical deletion/archive and dashboard materials for semantic overlap; assess cascade counterexample. No native or offline test claimed. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
