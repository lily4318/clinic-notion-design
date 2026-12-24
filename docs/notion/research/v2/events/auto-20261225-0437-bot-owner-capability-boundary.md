# Bot identity endpoint — capability versus owner disclosure
Trace: AUTO-20261225-0437-BOT-OWNER-CAPABILITY-BOUNDARY
Canonical candidate: notion-api:get-self
Source: https://developers.notion.com/reference/get-self
Publisher: Notion; accessed 2026-12-25 Taiwan; update date not displayed; API version 2026-12-01.
Baseline: 0afdff5e33f8fd5113e9ccdf1c7f8b00574bcbe0
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened original, 682 lines. Inspected returned code samples, error examples, endpoint description, capability paragraph and visible response schema (101–675). Lines 576–580 distinguish personal access token bot ownership, endpoint eligibility via content/property/comment capabilities, and owner-field disclosure via user-information capabilities. Lines 614–675 show person/bot alternatives but only person branch expanded in extraction; bot branch and nested attributes not fully inspected. No visual completeness certification.

## Distill
Synthetic counterexample: a health-check implementation treats user-information capability as sufficient to call users/me, and treats absence of owner email as a failed connection. Both assumptions are wrong under current documentation: user-information capability alone is insufficient, while an eligible connection without email disclosure can still satisfy endpoint capability conditions. Separate endpoint eligibility from optional owner disclosure; do not request extra access merely to satisfy a health check. For a personal access token the owner is its creator, not necessarily the human currently operating a downstream workflow. Do not use owner identity as proof of business-record access or actual operator identity. No actual API calls or personal data. General capability distinction is already known; specific asymmetry is candidate only.

## Compare
Read full historical events auto-20261222-1041-custom-block-viewer-identity-grant-boundary.md (known ID versus resolving viewer), auto-20261224-2335-connection-token-cutover.md (credential rotation side effects), manual-20261211-property-object-verification-capability.md (schema creation versus value write). These overlap general identity and capability separation but do not explicitly document this endpoint's user-information-only exclusion and owner email disclosure distinction. Latest tree filename check for get-self/bot-owner/bot-user/user-list/connection-capability; not global semantic dedup. No slot claimed.

## Next
Independent reviewer inspect expanded bot schema and historical capability aliases, assess redundancy and source completeness before any credit. No Notion/TEST, deployment, permission, personal data, secret or cost changes.
