# AUTO-20261207-2040-STATUS-CODES
Notion Docs — Status codes; https://developers.notion.com/reference/status-codes; canonical notion-api:status-codes; publisher Notion; accessed 2026-12-07; publication/update date unknown. Baseline a65373b391b1c5b1a3deb2c86e3e88577547cc0d. Candidate index hits: []. Historical semantic dedup incomplete; R1 pending, no validated slot.
Read rendered original L22–54 in full: introduction, success table and all error rows (400,401,403,404,409,429,500,502,503,504,529). No substantive media shown; linked documents not part of this page. FULL_TEXT_PENDING_DEDUP.
## Independent counterexamples
- L37–43: identical HTTP 400 can mean malformed JSON, unsupported operation, schema mismatch or missing API version. Retrying unchanged billing payload cannot repair these distinct causes.
- L45–46: 403 may be workspace capacity rather than permission; 404 may be missing sharing rather than deletion. Do not automatically recreate a missing care episode or grant broad access.
- L47: 409 can indicate collision or upload provider failure. Re-read current data before retrying a stale update; do not overwrite a concurrently edited price plan.
- L51–52: two 503 codes have different meanings; a write may already have saved. A generic retry can duplicate a session; inspect retry guidance and verify state first.
- L54: 529 overload requires respecting Retry-After; a fixed aggressive retry loop is not appropriate.
No live Notion testing or changes. New confirmed sources 0; validated rounds 0; five counterexamples; last recorded 10/10 baseline 0/10000, not independently recomputed.
