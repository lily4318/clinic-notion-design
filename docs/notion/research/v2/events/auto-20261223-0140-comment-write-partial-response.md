# Comment creation — successful minimal response is not failed creation
Trace: AUTO-20261223-0140-COMMENT-WRITE-PARTIAL-RESPONSE
Canonical candidate: notion-api:working-with-comments
Source: https://developers.notion.com/guides/data-apis/working-with-comments
Publisher: Notion; accessed 2026-12-23; publication/update date not displayed; examples API 2026-12-01.
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.
Baseline: cf530f8c70cc3ee3f8d27e9fa3eaf1e9187374c9

## Learn and distill
Opened official original, read substantive text L80–464 (overview, capabilities, list, create, inline, update, delete, reply, conclusion). Three linked screenshots not inspected; no native calls. L239–240 specifies that a connection with comment write but without read capability receives only id and object on successful creation. L168 specifies mutually exclusive body representations. L351 says deleting the last comment also removes the discussion.
Candidate delta: a minimal successful create response is not evidence of failed creation. Synthetic counterexample: a grant reminder integration posts a comment, receives a successful response containing id/object only, and its validator expects rich_text. It labels success as failure and retries creation, potentially duplicating reminders. Treat successful minimal response as creation acknowledged, retain returned ID if needed, distinguish body verification unavailable from failed creation. Do not infer comment text was independently read back or change capabilities merely to satisfy a generic response validator. No new business database required. Boundary: documented REST create-comment response, not all endpoints, not transport timeout or ambiguous outcome; no assertion of idempotency.

## Compare
Read full AUTO-134 property comments and conditional color, auto-20261216-1037-list-comments-resolved-scope, auto-20261221-1745-export-html-resolved-comments. These address missing annotations, audit evidence, unresolved-only list scope and export alternatives. This candidate concerns successful write response shape and duplicate creation from an incorrect validator, not absence of historical objections. Filename scan of latest tree found these three comment/discussion files and no matching target. Global aliases and semantic dedup remain unverified; no slot assigned.
## Next
Independent reviewer inspect screenshots and compare historical capability, partial response and retry examples for semantic overlap. Verify synthetic validator cases (successful minimal, successful full, error, ambiguous transport); no native test claimed. No Notion/TEST, deployment, permission, personal data or cost changes.
