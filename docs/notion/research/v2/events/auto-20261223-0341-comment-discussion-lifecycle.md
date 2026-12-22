# Comment deletion — discussion identity lifetime
Trace: AUTO-20261223-0341-COMMENT-DISCUSSION-LIFECYCLE
Canonical candidate: notion-api:working-with-comments
Source: https://developers.notion.com/guides/data-apis/working-with-comments
Publisher: Notion; accessed 2026-12-23; update date not displayed; examples API 2026-12-01.
Baseline: b042875a197a8cdcfe6f7d3ee6cc2bbf89c700bf
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official original, read substantive L80–464 including permissions, list, create, inline, update, delete and reply. Three screenshots not inspected. L351 documents deletion limited to connection-created comments and removal of an emptied discussion; L379–380 distinguishes replying to an existing discussion from creating a whole-block comment. L137 and L243/290 require careful distinction between selected-text threads and whole-block comments.

## Distill
A discussion identifier has a lifetime tied to its remaining comments. Synthetic counterexample: a grant review automation removes its sole obsolete reminder and then tries to post a replacement using the cached discussion identifier. The deletion can remove the discussion itself, so the cached identifier no longer establishes an existing reply target. If another comment remains, this particular empty-thread condition does not apply. Do not assume a specific error code or automatic recreation. Use the existing business page as the stable business identity; verify the intended discussion still exists before a reply, and distinguish a new page/block comment from a reply. Do not silently replace selected-text anchoring with a whole-block comment. No extra database or permission changes needed. This is a proposed failure case, not native testing.

## Compare
Read full related files: docs/notion/research/notion-deep-study-auto-20261122-2136-property-comments-and-conditional-color.md; docs/notion/research/v2/events/auto-20261216-1037-list-comments-resolved-scope.md; docs/notion/research/v2/events/auto-20261221-1745-export-html-resolved-comments.md; docs/notion/research/v2/events/auto-20261223-0140-comment-write-partial-response.md. Prior partial-response event already cites the deletion rule, so the rule itself is not new; candidate delta is the stale reply target after deletion and the anchoring boundary, not the previously studied duplicate creation, resolved-only visibility, or audit evidence. Same canonical as prior partial event, both null slot, no formal duplicate credit. Local filename and full-text comparison only; global novelty and independent acceptance pending.

## Next
Inspect three screenshots and independently compare stale identifiers and deletion/recreation examples across history; reject if equivalent. Verify synthetic cases sole comment versus remaining comments, and selected-text reply versus new block comment. No live Notion/TEST, deployment, permissions, personal data or cost changes.
