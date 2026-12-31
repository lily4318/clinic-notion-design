# Large database insertion position — UI observation boundary
Trace: AUTO-20261231-1938-LARGE-DATABASE-INSERTION-POSITION
Canonical candidate: notion-help:intro-to-databases
Source: https://www.notion.com/help/intro-to-databases
Publisher: Notion; accessed 2026-12-31; publication/update date not displayed.
Baseline: 677a6523166586af464c5686d038d84a2ed79b22
State: PARTIAL; slot: null; formal rounds added: 0.
## Learn
Opened official original, 378 extracted lines; read substantive text L84–287, covering creation, full-page/inline, duplication, adding/opening pages, item options, customization, collaboration. Embedded video and images not inspected; incomplete multimedia reading.
L162 explicitly warns that above 1,000 items newly created pages can appear within the collection rather than at its end because of sorting/indexing. This is a UI placement caveat, not a documented maximum capacity or API result cap.
## Distill
Counterexample (synthetic): an administrative clerk adds a reimbursement entry to a 1,001-item database, checks only the last visible row, assumes the write failed, and enters the same receipt again. The resulting duplicate is a business risk, not an observed Notion defect. Verify the created record using its page identity or existing receipt identifier and appropriate view, rather than row position. Do not add a second database or a redundant tracking field solely for this caveat. At or below 1,000 items the cited note does not guarantee append order; explicit sorting/filtering can affect placement. The note does not prove eventual visibility, uniqueness enforcement, or successful creation.
## Compare
Read historical AUTO-165 sort-data-source-entries (API sort priority, ties, pagination and UI/API differences), API pagination 20261121-1739 (cursor termination and endpoint caps), AUTO-132 list-views-pagination (inventory completeness), AUTO-141 and AUTO-162 property pagination, and 20261213-1144 pagination-template-envelope. These concern retrieval completeness or ordering, not the specific UI insertion-position inference leading to duplicate manual entry. Local distinction only; filename scan for intro-to-databases/insertion-position/large-database/1000-item found no matching paths at write check; source aliases and global semantic dedup remain unverified.
## Next
Independent review of source media and historical UI database creation/duplicate-entry research; verify whether the counterexample is globally novel. No R1 assignment, no self-validation. No live Notion tests, production/TEST, deployment, permissions, personal data or cost changes.
