# Rich text — redacted annotations and false formatting drift
Trace: AUTO-20270102-1245-RICH-TEXT-REDACTED-STYLE-DIFF
Actor: research-auto. Canonical candidate: notion-api:rich-text (existing source). Slot: null. State: PARTIAL. Formal credit: 0.
Source: https://developers.notion.com/reference/rich-text ; publisher Notion; accessed 2027-01-02; publication/update date not displayed.
Baseline: 747238a013a622e2a7e53c8f48f42bcab923506e.
## Learn
Opened official original, extracted lines 21–386 of 393: common fields, annotation table, equation, six mention variants, text/link examples and limits pointer. Visual/media completeness not independently verified.
## Distill
Lines 133 and 209 specify default annotations when a database/page mention is inaccessible. Therefore a comparison of annotation values across different access contexts cannot establish that formatting changed. This is distinct from identifying a referenced entity by ID.
Counterexample: a document synchronization audit compares the same page mention with bold=true in an accessible snapshot and bold=false in a restricted snapshot, and automatically queues a formatting repair. The apparent difference can be caused by access-dependent representation rather than a source edit. Even matching IDs do not establish annotation comparability. Treat the comparison as indeterminate when access context is unknown or restricted; do not infer restriction solely from the label Untitled or default styling. Do not issue corrective writes on that evidence alone. For plain-text search where styling is irrelevant, no additional state is needed; for formatting audits, retain existing snapshot provenance if available rather than adding a business database. No claim that every annotation difference is redaction, or that API writes are supported for all mention types.
## Compare
Actually read full pinned auto-20261211-1644-rich-text-template-serialization.md and auto-20261217-1344-rich-text-mention-identity.md. The former covers dynamic placeholder serialization; the latter covers identity collisions under redacted display, including stable IDs. Neither specific counterexample concerns false formatting drift despite matching identity. General typed representation and access-dependent display are already known, not new claims. Latest tree checked for related filenames; global semantic dedup and independent acceptance pending. No new source or slot claimed.
## Next
Independent review of annotation-specific novelty and original visual completeness; compare against historical synchronization and access-context studies. No live Notion calls, production/TEST changes, permissions changes or costs.
