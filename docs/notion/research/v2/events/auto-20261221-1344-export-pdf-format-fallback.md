# Export PDF — requested format is not delivered format
Trace: AUTO-20261221-1344-EXPORT-PDF-FALLBACK
Canonical candidate: notion-help:export-your-content
Source: https://www.notion.com/help/export-your-content
Publisher: Notion Help; accessed 2026-12-21; update date not displayed.
Baseline: b7307e47ecd340ecc4db8f85b7b2d5d19cc1ea3a
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original (400 lines), read L84–283 including PDF, HTML, Markdown/CSV, printing, workspace export and admin API introduction. Remaining FAQ and linked screenshots not fully inspected. L126 explicitly describes HTML fallback when PDF export fails. L149 describes optional HTML comment export; do not infer fallback automatically includes comments.

## Distill
A successful download after requesting PDF does not establish PDF delivery. Candidate counterexample: a grant reporting workflow accepts an exported artifact solely because download completed and labels it a PDF submission; HTML fallback is not the requested deliverable. Verify actual artifact format and readability before accepting the report; if HTML, retain as an alternative artifact but mark PDF requirement unmet. No extra business database or persistent status field required merely to perform this check. Format validity does not prove report content, completeness, or acceptance by a recipient. Do not infer API export behavior from this UI rule.

## Compare
Read historical CSV import (20261121-1642), AUTO-138 relations/rollups, AUTO-153 forms-schema-sharing, and 20261218 form-original-database. General restoration limitations and form export failure are already known; do not claim them as new. The PDF-to-HTML fallback despite a delivered artifact is a different concrete mechanism from absent export or broken relation restoration. Local filename scan found no dedicated PDF fallback event; global semantic dedup remains incomplete. No slot assigned.

## Next
Independent review: inspect remaining FAQ and screenshots, search historical semantic equivalents of format substitution; reject if overlapping. Synthetic acceptance cases: readable PDF meets format criterion; readable HTML does not meet PDF criterion; unreadable PDF fails readability. These are proposed cases, not executed native tests. No Notion/TEST, deployment, permissions, personal data or cost changes.
