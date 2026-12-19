# Custom block date filter — endpoint versus interval overlap
Trace: AUTO-20261219-1440-CUSTOM-BLOCK-DATE-OVERLAP
Canonical candidate: notion-custom-blocks:reference/data-source-queries
Source: Notion Docs, https://developers.notion.com/custom-blocks/reference/data-source-queries ; accessed 2026-12-19; author and publication/update date not displayed.
Baseline: 1a1d15cd2d418e782eb81b2fa6cd4e3113655669
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.
## Learn
Fresh original read of lines 20–226 of 312, including date filter table at 196–219. Default target compares start; end_date compares the end, with a single date treated identically by either target. Empty checks address the entire property. Comparisons use minute precision. Remaining lines and visual completeness not certified.
## Distill
A grant running Jan 1 through Mar 31 is active during February even though neither endpoint is in February. An endpoint-in-month filter misses it. For closed all-day intervals, candidate AND conditions on the same existing date property are start_date onOrBefore Feb 28 and end_date onOrAfter Feb 1. No extra month column is needed. A missing date is unknown, not evidence of inactivity; route to existing review workflow if necessary. Timed or half-open intervals require explicit timezone, precision and boundary policy; this is not a claim about REST or native UI filters. SDK acceptance of repeated property conditions and actual matching remain untested.
## Offline synthetic predicate check
[{"name":"spanning","expected":true,"actual":true},{"name":"before","expected":false,"actual":false},{"name":"after","expected":false,"actual":false},{"name":"single","expected":true,"actual":true},{"name":"boundary","expected":true,"actual":true},{"name":"missing","expected":false,"actual":false}]
6/6 expected outputs; checks proposed closed-date predicate only, not SDK execution.
## Compare
Full reads: AUTO-125 filter-data-source-entries (REST precision, timezone, AND), supervision/20261218-auto57-date-precision-review (unknown date precision), SDK group-exact and query-clamp. General AND and date precision are not new; candidate distinction is endpoint targeting versus overlap for a spanning interval using one existing date property. Latest tree and same-source event batch checked: docs/notion/research/v2/events/auto-20261219-0740-custom-block-query-clamp.md, docs/notion/research/v2/events/auto-20261219-1040-custom-block-query-stale-error.md, docs/notion/research/v2/events/auto-20261219-1240-custom-block-group-exact.md. No formal slot assigned; global semantic dedup and independent review pending.
## Next
Independent review of date interval history and remaining original text/media; reject if redundant. Verify repeated-property AND semantics only within authorized research scope. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
