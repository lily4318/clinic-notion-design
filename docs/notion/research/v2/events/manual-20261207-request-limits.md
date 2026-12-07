# MANUAL-20261207-RATE-LIMITS-TEXT
- Notion Docs, Request limits, https://developers.notion.com/reference/request-limits ; canonical notion-api:request-limits; publisher Notion; 2026-12-07 access; publication/update date unknown.
- Main baseline d2ddb4a60d77d49a6235e87d5b42df708c15fb9d; bootstrap index has no exact match in seven core files plus eight recent research reports; remaining 178 historical research files unscanned, so not a confirmed new unique source. R1 slot pending historical audit; no validated rounds.
- Read public rendered text L21–247: rate limit types, plans, error reasons, retry/backoff and four language examples, 503 ambiguity, payload and property limits. No separate substantive images/video visible in returned text; external linked docs not counted. FULL_TEXT_PENDING_DEDUP, not credited as strict R1; source scope and semantic dedup pending.
## Independent counterexamples
1. Per-connection limit differs by plan; workspace and endpoint budgets are shared or separate. Parallel workers each under their own budget may still be throttled; a successful test with one worker cannot prove parallel readiness.
2. Some 429 responses indicate a blocked connection, not temporary throttling. Blind retries could never recover; distinguish reason and Retry-After (which can exceed one minute for workspace limits).
3. A write can commit but return 503: repeated creation of a Session/Billing page can duplicate it. Read the committed resource/child IDs or verify state first; absence of a response is not proof of failure.
4. A relation can contain more than 100 links while a single write caps array size; splitting writes is unsafe because each replaces the array. A paginated read is not a safe replacement payload by itself.
5. Request-size limits and workspace plan block limits differ; 400 validation and 403 permission/plan failures must not be treated as transient rate limits.
## Outcome
One real public source textual study, five counterexamples; new confirmed unique sources 0; validated R1–R10 0; newly complete 10/10 0. Last recorded baseline 0/10000 not independently recomputed. No Notion/production writes or live API tests. Research implications are hypotheses, not implementation authorization.
