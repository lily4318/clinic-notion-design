# Markdown & CSV export — callout serialization exception
Trace: AUTO-20261221-1845-EXPORT-MARKDOWN-CALLOUT-HTML
Canonical candidate: notion-help:export-your-content
Source: https://www.notion.com/help/export-your-content
Publisher: Notion Help; accessed 2026-12-21; publication/update date not displayed.
Baseline: 3225f6af8469860c36421f82b328d1dd104db79b
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original (400 lines), read returned substantive L84–276. L184 states callout blocks use HTML in Markdown & CSV export because Markdown lacks an equivalent. L196 describes the ZIP containing CSV and Markdown pages. Remaining FAQ and screenshots not inspected. No native export performed.

## Distill
The requested Markdown export does not guarantee every block is represented by native Markdown syntax. This is a block-level serialization exception, not whole-document PDF fallback. Synthetic counterexample: a grant handoff guide puts an exception to the normal reimbursement rule in a callout. A downstream plain-Markdown renderer that drops HTML may omit the exception even when the ZIP and Markdown file are valid. The omission is a hypothesis about the consumer, not a documented Notion failure. Verify preservation of the callout's meaning in the actual target renderer; prefer a compatible existing reader or an appropriate export format rather than duplicating the business rule in a new database. Do not assume the exact HTML placement, tag structure, sanitization behavior or API Markdown serialization from this UI documentation. Preserve original artifact; never execute untrusted HTML.

## Compare
Read historical CSV import, AUTO-160 retrieve-page-markdown, AUTO-161 update-page-markdown, markdown-v1-rejection, and three existing export events. Prior work covers missing blocks, syntax version differences, restoration, PDF fallback, view coverage and resolved comments. Candidate delta is documented HTML representation of a supported callout within the Markdown & CSV export mode and consumer-level semantic loss despite a valid artifact. Latest related files rechecked before create: notion-deep-study-auto-20261124-0036-retrieve-page-markdown.md, notion-deep-study-auto-20261124-0142-update-page-markdown.md, auto-20261216-1643-markdown-v1-rejection.md, auto-20261221-1344-export-pdf-format-fallback.md, auto-20261221-1643-export-view-scope.md, auto-20261221-1745-export-html-resolved-comments.md. No dedicated callout export event found in local comparison; global semantic dedup and independent acceptance pending. No slot claimed.

## Next
Independent reviewer should check remaining FAQ and screenshots and compare historical unsupported-block and HTML conversion knowledge. Proposed synthetic checks: consumer preserves callout text; consumer strips HTML and loses exception; consumer preserves text but loses visual emphasis (acceptability depends on requirement). No native tests executed. No Notion/TEST, deployment, permissions, personal data or cost changes.
