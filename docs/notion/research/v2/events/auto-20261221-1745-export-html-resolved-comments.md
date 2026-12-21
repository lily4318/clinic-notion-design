# HTML export — resolved discussion evidence differs from list-comments scope
Trace: AUTO-20261221-1745-EXPORT-HTML-RESOLVED-COMMENTS
Canonical candidate: notion-help:export-your-content
Source: https://www.notion.com/help/export-your-content
Publisher: Notion Help; accessed 2026-12-21; update date not displayed.
Baseline: 7343d20c4eb91554764efbdae4ecdf0e12a70407
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, 400 lines, read returned L84–276. L149 specifies optional HTML export of page and block comments, including resolved and unresolved discussions and referenced items. FAQ remainder and linked screenshots not inspected. No native export.

## Distill
HTML export with comments selected has a documented discussion scope different from the unresolved-only list-comments API. Counterexample: a synthetic grant reviewer resolves a question about a calculation; an archival handoff using only list-comments returns no open discussions, while HTML export with comments enabled is a candidate route to retain the resolved discussion. Do not assume HTML export always includes comments, that it captures deleted comments, that referenced files are independently recoverable, or that it establishes approval or immutable audit history. For a requirement to preserve discussion context, first evaluate the existing export option rather than inventing a duplicate comment database. For a requirement to preserve binding approval, existing authoritative decision records remain necessary. No actual export or access change authorized.

## Compare
Read full historical CSV import, AUTO-134 property comments and conditional color, auto-20261216-1037-list-comments-resolved-scope, auto-20261221-1344-export-pdf-format-fallback, auto-20261221-1643-export-view-scope. The unresolved-only API and absence-not-approval principle are already known; PDF fallback event mentions HTML comments but does not analyze the alternative archive scope. Candidate delta is choosing the optional HTML export for resolved discussion context rather than treating API pagination as archival coverage. Local comparison only; global novelty uncertain, no slot claimed. Same canonical as two existing export events, both null slot; no formal duplicate credit.

## Next
Independent reviewer should check whether this delta is sufficiently distinct from the prior resolved-thread counterexample; reject if not. Inspect screenshots and remaining FAQ. Proposed synthetic checks: resolved discussion plus comments enabled vs disabled; empty unresolved list does not establish historical absence; discussion archive does not establish approval. No native tests. No Notion/TEST, deployment, permissions, personal data or costs.
