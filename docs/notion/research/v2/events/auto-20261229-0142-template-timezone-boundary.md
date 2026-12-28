# Template timezone — business-day boundary
Trace: AUTO-20261229-0142-TEMPLATE-TIMEZONE
Canonical candidate: notion-api:creating-pages-from-templates (existing source, no new unique source).
Source: https://developers.notion.com/guides/data-apis/creating-pages-from-templates
Publisher: Notion; accessed 2026-12-29; publication/update date unknown; example API version 2026-12-01.
Baseline: bbfe7938dd36fc73d1985f264b15c1af2f80df28
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened original, read returned substantive lines 84–210 including examples, table, asynchronous processing, failure and FAQ. Screenshot line 92 not inspected; linked pages excluded. Lines 158–165 and 196–198 establish optional template timezone on create and update, user-associated defaults for public connections/PATs and UTC for internal connections.

## Distill
A fixed Taiwan business-day workflow can assign a different calendar day when the connection type changes, even at the same instant. Counterexample: at 00:30 Taipei on Dec 29, an internal connection without explicit timezone resolves the date in Dec 28 UTC, whereas explicit Asia/Taipei resolves Dec 29. A daily administrative checklist may therefore be associated with the wrong business day if its template uses @today. Specify the business timezone in the template request rather than adding a corrective business field. This applies to template variables, not arbitrary date properties, display timezone, or a guarantee of background job completion. Exact instant of asynchronous resolution is not established; a job crossing midnight needs separate verification. If the business date is defined by request time rather than template processing time, explicitly model that date instead of assuming @today guarantees it.

## Compare
Read 7 related historical files at the latest baseline. Relevant keyword excerpts below; filename screening and local comparison are not global semantic dedup. The recovery-append event already reads the timezone section but its counterexample concerns duplicate blocks and destructive replacement, not calendar-day attribution. Other related files address template relation/repeat, list scope, pagination, chart quota and serialization. No formal slot claimed; independent review must assess overlap and source aliases.
[
  {
    "path": "docs/notion/research/notion-deep-study-auto-20261123-0636-database-template-relation-repeat.md",
    "lines": []
  },
  {
    "path": "docs/notion/research/notion-deep-study-auto-20261124-0337-list-data-source-templates.md",
    "lines": []
  },
  {
    "path": "docs/notion/research/v2/events/auto-20261211-1644-rich-text-template-serialization.md",
    "lines": [
      "Distillation: plain text is suitable for display/search, not lossless serialization. A template containing a literal @Today and a dynamic today mention can have identical display strings but distinct behavior on duplication. Flattening makes the distinction unrecoverable; guessing from the string can also convert intentional literal text into dynamic behavior. Preserve typed representation for semantic backup; do not infer that arbitrary template mention writes are supported or that inline mentions populate database properties. For search-only export plain text suffices. Minimum sufficient design: avoid adding date/person fields or automation solely to compensate for lossy conversion; business-critical structured properties may still be necessary.",
      "Executed synthetic JS test: typed signature = JSON.stringify(mention.template_mention) for template mentions, null otherwise; compare JSON round-trip against flattening to literal text. Inputs today, now, me, literal @Today, literal @Me, ordinary text. Results [{\"i\":0,\"structuredPreserved\":true,\"flattenLosesDynamic\":true,\"expectedLoss\":true},{\"i\":1,\"structuredPreserved\":true,\"flattenLosesDynamic\":true,\"expectedLoss\":true},{\"i\":2,\"structuredPreserved\":true,\"flattenLosesDynamic\":true,\"expectedLoss\":true},{\"i\":3,\"structuredPreserved\":true,\"flattenLosesDynamic\":false,\"expectedLoss\":false},{\"i\":4,\"structuredPreserved\":true,\"flattenLosesDynamic\":false,\"expectedLoss\":false},{\"i\":5,\"structuredPreserved\":true,\"flattenLosesDynamic\":false,\"expectedLoss\":false}]. Six of six matched expectations; no live Notion behavior tested. "
    ]
  },
  {
    "path": "docs/notion/research/v2/events/auto-20261213-1144-pagination-template-envelope.md",
    "lines": []
  },
  {
    "path": "docs/notion/research/v2/events/auto-20261223-1742-chart-template-quota.md",
    "lines": []
  },
  {
    "path": "docs/notion/research/v2/events/auto-20261226-2041-template-recovery-append.md",
    "lines": [
      "Opened original, read substantive text lines 84–210 including examples, table, timezone, webhook flow, failure and FAQ. Screenshot at line 92 not inspected; linked sources not counted. Lines 189–190 describe partial background copy and duplicate risk on reapplication; lines 196–198 distinguish append from destructive replacement."
    ]
  },
  {
    "path": "docs/notion/research/v2/events/manual-20261213-inline-template-default-scope.md",
    "lines": []
  }
]

## Offline synthetic test
[
  {
    "instant": "2026-12-28T16:30:00Z",
    "zone": "UTC",
    "expected": "2026-12-28",
    "actual": "2026-12-28",
    "pass": true
  },
  {
    "instant": "2026-12-28T16:30:00Z",
    "zone": "Asia/Taipei",
    "expected": "2026-12-29",
    "actual": "2026-12-29",
    "pass": true
  },
  {
    "instant": "2026-12-29T08:00:00Z",
    "zone": "UTC",
    "expected": "2026-12-29",
    "actual": "2026-12-29",
    "pass": true
  },
  {
    "instant": "2026-12-29T08:00:00Z",
    "zone": "Asia/Taipei",
    "expected": "2026-12-29",
    "actual": "2026-12-29",
    "pass": true
  }
]
4/4 expected outputs. Fixed UTC/+08 conversion for these synthetic December instants only; not a general IANA implementation or native Notion test.

## Next
Independent review of source image, historical semantic overlap and request-versus-resolution timing; reject if redundant. No self-acceptance. No Notion/TEST, deployment, permissions, personal data or cost changes.
