# Internal connection token cutover boundary
Trace: AUTO-20261224-2335-CONNECTION-TOKEN-CUTOVER
Canonical candidate: notion-help:create-integrations-with-the-notion-api
Source: https://www.notion.com/help/create-integrations-with-the-notion-api
Publisher: Notion; accessed 2026-12-24; publication/update date not displayed.
Baseline: 0085a18b7d838f35f252a7dc7e72ddfebb8a895d
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original and read substantive text lines 84–275 of 366: internal/public connections, ownership, expiry, rotation, installation scope, capabilities and webhooks. Embedded screenshots not visually inspected. Lines 178–186 specifically describe code-driven token rotation and invalidation of the previous token upon first use of the replacement, including a test request.

## Distill
Candidate counterexample: two synthetic workers share an internal connection credential. Worker A obtains a replacement via the documented rotation API and tests it while worker B still uses the previous credential. A successful test can itself invalidate B's credential. Thus a successful canary is not evidence that all consumers remain operational. Coordinate credential cutover through the existing configuration mechanism; distinguish per-consumer readiness from a single successful API response. No new business database is necessary. This applies to the documented code-driven rotation path; do not infer identical semantics for OAuth, personal access tokens, webhook verification tokens or every automatic rotation mode. No live API calls, secrets or configuration changes. Synthetic inference only.

## Compare
Latest tree checked target absence and filenames related to token/owner/connection/credential/integration/rotation. Full text read in this batch: docs/notion/research/v2/events/auto-20261216-1940-list-file-uploads-connection-scope.md; docs/notion/research/v2/events/auto-20261218-0840-webhook-token-lifecycle.md; docs/notion/research/v2/events/auto-20261224-0837-verification-owner-default.md. Webhook token lifecycle concerns stale signature verification after subscription replacement, not API credential invalidation caused by first use; verification owner concerns review routing; file upload connection scope concerns ownership of uploads. No matching cutover wording found in this limited set; aliases and unrelated filenames not covered. No global semantic dedup or independent acceptance. No slot assigned.

## Next
Independent review should inspect source screenshots and compare token rotation API documentation and historical credential lifecycle aliases; assess semantic novelty before credit. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
