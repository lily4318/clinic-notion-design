# Custom view — conflicting documentation and capability evidence
Trace: AUTO-20261229-0735-CUSTOM-VIEW-CONTRACT-DISCREPANCY
Canonical candidate: notion-api:create-view (existing source)
Source: https://developers.notion.com/reference/create-view
Cross-check: https://www.notion.com/help/custom-blocks
Publisher: Notion; accessed 2026-12-29; API version 2026-12-01; publication/update dates not displayed.
Baseline: c1b72f8362e3d7480e33f6da96d720adfaf46f3f
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened both originals. API reference extraction 1218 lines, read opening examples and returned endpoint description/body/response schema; not full line-by-line reading. Help article substantive lines 84–214 read, including FAQ, access and plan prerequisites. Visual completeness not certified. API prose describes custom type and definition/data source settings, but the displayed type enum omits custom. Help FAQ says public API custom view support is forthcoming. These are conflicting documentation signals, not proof of either runtime support or rejection.

## Distill
Synthetic grant dashboard generator sees custom in endpoint prose and assumes its generated enum-based client can serialize it; the displayed enum excludes it. Conversely a generator using only the enum might rule out a capability described in prose. Do not resolve this conflict by assuming either representation is definitive. For an ordinary ledger, use a documented native table view if it meets requirements; for a genuinely custom interface, mark API availability unverified until version-specific schema/client and authorized isolated evidence agree. No extra database, worker, deployment, plan upgrade or permissions change. This is documentation-contract uncertainty, not a runtime API failure claim. The prior candidate of copying native filter/sort configuration into custom view is a separate restriction, not the new counterexample here.

## Compare
Read returned full contents of 6 create-view historical records: docs/notion/research/notion-deep-study-auto-20261121-2338-create-view.md; docs/notion/research/notion-deep-study-auto-20261122-1543-create-view.md; docs/notion/research/notion-deep-study-auto-20261122-1645-create-view-independent-recheck.md; docs/notion/research/notion-deep-study-auto-20261122-1737-create-view-configuration-audit.md; docs/notion/research/notion-deep-study-auto-20261123-1542-create-view-api.md; docs/notion/research/v2/events/auto-20261217-1140-create-view-example-contract.md. Targeted filename screening for custom-view, custom-blocks, worker and create-view; existing custom block binding and SDK studies concern runtime data access and are not sufficient evidence of REST creation support. Local comparison only; exact semantic overlap across all historical records remains unverified. No slot assigned.

## Next
Independent reviewer compare the prose/schema/FAQ discrepancy against prior create-view example-contract research and version-specific SDK types; reject if redundant. No native API test or full-source certification. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
