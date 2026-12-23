# Unique ID ordering versus business chronology
Trace: AUTO-20261223-2039-ID-COMMENT-ANCHOR
Canonical candidate: sparxno:blog/notion-unique-id
Source: https://www.sparxno.com/blog/notion-unique-id
Publisher: Sparxno; individual author and exact publication date not displayed in opened body. Read 2026-12-23.
Baseline: 44cdfbbaa14ae50236e1a0d30b83d98c6da8c4f1
State: PARTIAL; slot: null; formal rounds added: 0.
## Learn
Opened source and read substantive lines 7–126 including both comparison tables, setup, URLs, sorting, four workflow examples, troubleshooting and FAQ. Header image (line 6) not visually inspected. Linked articles not counted. Source recommends sorting IDs for ticket chronology (52) and unpaid invoices (66–70). Official corroboration https://www.notion.com/help/unique-id confirms automatic assignment to existing/new items and stable numbers, not business event chronology.
## Distill
A generated identifier can be useful for lookup without being the ordering key for the underlying business event. Synthetic counterexample: reimbursement A incurred Dec 20 entered Dec 21 gets ID 41; reimbursement B incurred Dec 1 entered Dec 22 gets ID 42. Sorting ID ascending gives A,B, but expense chronology is B,A. A period review that assumes highest ID means latest incurred expense will select the wrong item even with no deletions, duplicates or prefix changes. Use existing expense/effective date for business chronology and ID for lookup; no additional database or redundant date if the required business date already exists. If dates tie, ID can be a deterministic secondary sort, not evidence of event time. This is an offline logical example, not native Notion execution. Source's ticket-order advice may be suitable for intake order only; official documentation does not guarantee ordering of retroactively assigned IDs on existing pages.
## Compare
Read historical docs/notion/research/notion-deep-study-auto-20261121-1537-unique-id.md (six counterexamples: gaps, composite key, prefix, approval, access, migration) and docs/notion/research/notion-deep-study-auto-20261122-2136-property-comments-and-conditional-color.md (eight counterexamples). Do not claim comment restrictions, gaps, prefix or approval boundaries as new. Backdated business chronology with intact consecutive IDs is distinct from those specific examples. Filename check found no Sparxno or same target event; content-wide source and semantic dedup remain pending, no slot assigned.
## Next
Independent review of source image, canonical identity and historical chronology/created-time research; verify whether this counterexample overlaps broader date-ordering studies. No Notion/TEST, deployment, permissions, personal data or expense changes.
