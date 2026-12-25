# MCP managed issuer cutover — research only
Trace: AUTO-20261226-0642-MCP-MANAGED-ISSUER-CUTOVER
Canonical candidate: notion-help:set-up-auto-connect-for-notion-mcp
Source: https://www.notion.com/help/set-up-auto-connect-for-notion-mcp
Publisher: Notion; accessed 2026-12-26 Asia/Taipei; author/update date not displayed.
Baseline: 23606f39a486fc9c24fbcd88d179262ca03d95dc
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened original directly, read all rendered substantive text L84–337 of 428, including prerequisites, three issuer paths, setup, troubleshooting table and FAQs. No substantive media indicated in extraction; visual completeness not independently established. Linked documents not counted.
L213–215 and L262–263 constrain issuer coexistence; the ChatGPT section explicitly states old issuer connections lose access immediately when replaced. L135 distinguishes external membership removal from immediate Notion disconnection. L313–315 distinguishes managed connections from other individual connections. L242 makes optional tenant ID matching a separate prerequisite.

## Distill
Candidate counterexample: a synthetic organization plans a parallel migration from one managed issuer to another in the same Notion workspace, expecting the old managed connection to remain usable during a pilot. The documented one-issuer constraint prevents that assumption; removing the old configuration for the ChatGPT cutover terminates old issuer access. An individually authorized connection from another tool is a separate category and cannot be assumed to disappear. A successful new issuer test does not establish continuity for old managed consumers. Use existing configuration and a planned cutover, not a duplicate business database. No claim about actual outage duration, rollback guarantees or user's configuration. Prior conversational candidate about eight-hour expiry is supporting context, not a separate novelty claim.

## Compare
Read full historical sharing-permission-inheritance (20261122-0237), authentication (20261209-1941), MCP SSE retirement (20261222-2345), connection-token-cutover (20261224-2335). Token cutover is the closest analogy but concerns first use of replacement internal API credential; this case concerns exclusive managed issuer configuration and immediate old-issuer access loss. SSE retirement concerns transport, authentication concerns attribution, sharing inheritance concerns data grants. Latest tree screened auto-connect/managed issuer/managed authorization filenames; no matching event found. No global semantic dedup or independent acceptance; source aliases remain possible.

## Next
Independent reviewer to verify full original completeness and compare issuer migration and identity lifecycle aliases, especially prior token cutover, before assigning a slot. No native test, Notion/TEST, deployment, permissions, personal data, secrets, cost or schedule changes.
