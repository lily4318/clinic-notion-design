# Emoji and icon — target-aware write capability
Trace: MANUAL-20261210-SIMPLIFIED-EMOJI-TARGET-WRITE
Actor: user-triggered inline execution of research schedule; not unattended scheduled run.
Canonical candidate: notion-api:emoji-and-icon (existing source; not a new unique source)
Source: https://developers.notion.com/reference/emoji-and-icon
Author: Notion documentation; publication/update date unknown; accessed 2026-12-10.
Baseline: 549aea80b2764d3fb836f3f1b44c3de7d88e778f
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Read actual rendered text lines 21–272, all four field/capability tables, all emoji/custom emoji/native icon code and response examples. No substantive visual media surfaced in the text extraction; original visual rendering not independently checked. API examples use Notion-Version 2026-12-01. The read/write matrix is scoped to page/database icons; line 36 expressly excludes file_upload on callout writes. Lines 138–159 cover workspace-local custom emoji IDs; 224–233 name and color normalization; 270–272 native icon conversion from external URL. No live API calls.

## Distill
New bounded counterexample: a shared icon write validator accepts file_upload for a page and then reuses that same allow-list for a callout; the callout request violates the documented target-specific write contract even if its uploaded ID is valid. This is a target/type capability mismatch, not transient URL expiry or semantic readback drift. A target-aware preflight gate rejects callout+file_upload and leaves page/database file_upload eligible for additional validation. Do not infer actual upload status, permissions, success, or API error code from this type check. Unknown target must not be silently permitted. Other icon types are deferred to their own rules.

## Compare
Actually read pinned existing emoji event (db0969b8567e48112626b9ea8de7edcb59e0579a), its local novelty review (5364c66a8a57bf8de1b3c43307e29f7751994abb), and file object event (269f36ef11fe08278d032d2808383c776c05cf40). Previous emoji event already mentions the target restriction as factual evidence but its counterexample is external/native false drift; this round operationalizes the restriction into a distinct target-capability counterexample. File object event concerns expired URL on delayed retrieval. This is local differentiation only; no assertion of globally novel knowledge or unique source. Historical semantic dedup and independent review pending.

## Offline test (actually executed in tool JS)
```js
const gate=(target,icon)=>icon.type==="file_upload"?(["page","database"].includes(target)?"ALLOW_TYPE_ONLY":target==="callout"?"REJECT_UNSUPPORTED_TARGET":"REQUIRE_TARGET_REVIEW"):"DEFER_OTHER_RULES";
```
- page / file_upload: expected ALLOW_TYPE_ONLY, actual ALLOW_TYPE_ONLY, PASS
- database / file_upload: expected ALLOW_TYPE_ONLY, actual ALLOW_TYPE_ONLY, PASS
- callout / file_upload: expected REJECT_UNSUPPORTED_TARGET, actual REJECT_UNSUPPORTED_TARGET, PASS
- callout / emoji: expected DEFER_OTHER_RULES, actual DEFER_OTHER_RULES, PASS
- unknown / file_upload: expected REQUIRE_TARGET_REVIEW, actual REQUIRE_TARGET_REVIEW, PASS
Five of five synthetic cases match the narrow proposed gate. This is a local logic test, not Notion API integration verification or independent acceptance.

## Next
Independent reviewer: compare target-dependent write capability against historical block/attachment/write-contract research; check original visual completeness; assess whether counterexample is genuinely novel globally. No R1–R10 credit until all requirements pass. Do not repeat the earlier raw JSON drift hypothesis.
Input blobs: {"docs/notion/research/v2/protocol.md":"298810d83afe7eb9fbe9e3dcfdb86f26d94c3b3e","docs/notion/research/v2/events/auto-20261210-1742-emoji-icon.md":"db0969b8567e48112626b9ea8de7edcb59e0579a","docs/notion/research/v2/events/auto-20261210-0840-file-object.md":"269f36ef11fe08278d032d2808383c776c05cf40","docs/notion/research/v2/supervision/novelty-review-auto-20261210-2036-emoji-icon.json":"5364c66a8a57bf8de1b3c43307e29f7751994abb"}
No production/TEST, deployment, permission, personal data, secret, cost, or schedule changes.
