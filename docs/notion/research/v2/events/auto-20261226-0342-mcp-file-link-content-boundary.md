# MCP file link versus content — December 15 contract change
Trace: AUTO-20261226-0342-MCP-FILE-LINK-CONTENT
Canonical candidate: notion-api:changelog (2026-12-15 file-content section)
Source: https://developers.notion.com/page/changelog
Publisher: Notion; entry dated 2026-12-15; accessed 2026-12-26.
Baseline: 41afdf2243ce75de48669a066249c58dd6267cbf
State: PARTIAL; slot: null; formal rounds: 0.

Read official changelog lines 123–125 and earlier October 5 entry lines 367–370; not all 913 lines or linked tool pages. REST retrieval guide search result corroborates hosted URL expiry, not a full reading.
Distillation: MCP download-link response now provides stable Notion links without expiry_time; private links require an authorized signed-in user. Content retrieval is a separate OAuth tool with 5 MiB limit and typed content output. REST hosted file URLs remain a separate contract.
Counterexample: a reimbursement reader treats a stable MCP link as a machine-readable binary URL and marks a successful link lookup as successful evidence extraction. A private link may require interactive authentication; even the content tool cannot handle a file above its documented limit. Keep link delivery distinct from content retrieval and mark extraction unverified until actual content is returned. No extra database or permission changes; do not apply REST expiry logic to MCP links. No claim that stable links guarantee continued access.
Comparison: actually read auto-20261210-0840-file-object.md (cached REST URL expiry) and auto-20261216-1743-file-upload-attachment-expiry.md (pre-attachment upload expiry). Previous round's proposed URL expiry counterexample duplicates the former and is discarded. New candidate concerns MCP link/content separation and size boundary. Latest tree filename scan for MCP file/changelog/download aliases returned no matches; not global semantic dedup.
Next: read linked official tool pages completely, compare historical MCP sources and independently review. No native test or self acceptance; no Notion/TEST or deployment changes.
