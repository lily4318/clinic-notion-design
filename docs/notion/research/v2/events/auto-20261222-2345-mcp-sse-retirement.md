# Notion MCP — transport retirement is independent of REST API version
Trace: AUTO-20261222-2345-MCP-SSE-RETIREMENT
Canonical candidate: notion-developers:guides/mcp/get-started-with-mcp
Source: https://developers.notion.com/guides/mcp/get-started-with-mcp
Publisher: Notion; accessed 2026-12-22 Asia/Taipei; publication/update date not displayed.
Baseline: 6f019be602fcf662b0d72eb53efa22f5d37fea55
State: PARTIAL; slot: null; formal rounds: 0; unique sources accepted: 0.

## Learn
Opened official original directly, extracted lines 80–452, covering connector setup, client configurations, transport migration, troubleshooting and FAQs. Lines 365–369 announce retirement of legacy SSE endpoint on 2027-02-23 and migration to Streamable HTTP at /mcp. Lines 370–416 cover configuration and bridge alternatives; lines 428–449 describe authorization/plan boundaries and hosted versus unmaintained server. Visual completeness and interactive tab rendering not independently verified.

## Distill
Candidate counterexample: a synthetic grant-management assistant upgrades its REST API version and verifies ordinary REST reads, but its separate MCP client still uses /sse. Passing REST checks does not establish MCP readiness for the announced retirement. A client that merely replaces the URL while retaining an SSE-only transport is also not proven ready. For a future authorized migration, check transport compatibility, endpoint configuration, authentication if prompted, and actual tool discovery. Do not modify business databases to solve a client transport issue. Before retirement, a legacy configuration is a migration risk, not proof of present failure. After retirement the announced policy applies to that legacy endpoint, not all SSE uses or all REST APIs. No claim about current user configuration or actual outage.

## Compare
Read full historical AUTO-144 data-source-query-migration, auto-20261209-1941-authentication.md, auto-20261211-0440-versioning-generated-links.md, and auto-20261216-1840-webhook-subscription-evolution.md. These address REST endpoint/identifier migration, credential attribution, generated record identity and subscription coverage respectively; none of these four establishes the dated MCP transport retirement. Initial upload-source direction was abandoned because filename normalization, multipart arrival order and header boundary already have dedicated events; no new upload claim. Latest research filename screening for MCP/SSE/transport returned no matching research event (not global semantic dedup). No slot assigned; same-source aliases remain possible.

## Next
Independent reviewer to verify announcement, source completeness and historical aliases; assess distinct counterexample and global dedup before assigning any slot. No live client configuration, authentication, tool-discovery test, Notion/TEST, deployment, permissions, private data, secrets, cost or schedule changes.
