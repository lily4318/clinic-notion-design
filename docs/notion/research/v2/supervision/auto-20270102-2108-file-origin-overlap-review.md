# Independent review: file origin versus returned discriminator
Date: 2027-01-02; status: PARTIAL; slot: null; formal credit: 0.
Baseline: 9757362e2563a7ca409c03755c715a54d719409f
Source: https://developers.notion.com/guides/data-apis/retrieving-files (Notion; update date not displayed; API examples 2026-12-01).
Reviewed event: events/auto-20270102-0440-file-origin-classification.md.
Independent evidence: current official guide extraction includes the three file variants, both retrieval examples, one-hour hosted link expiry and next-step note. It explicitly describes API upload conversion after attachment. Visual completeness not verified.
Local semantic comparison: full events auto-20261226-1340-file-read-discriminant.md, auto-20261210-0840-file-object.md and auto-20261227-0636-file-refresh-target-drift.md read. The December 26 event already explicitly prohibits inferring original upload channel from hosted type. January 2 routing failure differs in downstream consequence (audit routing versus parser failure), but shares the same information-loss mechanism. Treat as overlapping, not a new independent counterexample or source. December 27 concerns replacement during refresh, a distinct mechanism.
Design implication: dispatch parsers on returned representation; route audit cases using independently recorded provenance only if required. Unknown provenance is not human provenance. No additional database justified by this evidence alone.
Decision: withhold slot; retain both historical events; do not count January 2 as novel based on changed scenario alone. Global semantic dedup and original rendering remain unverified. No live API test. Next: choose another pending event with distinct mechanism rather than rechecking this source. Research files only.
