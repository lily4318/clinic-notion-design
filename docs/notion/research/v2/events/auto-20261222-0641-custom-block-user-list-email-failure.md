# Custom block user listing — optional email changes failure scope
Trace: AUTO-20261222-0641-CUSTOM-BLOCK-USER-LIST-EMAIL-FAILURE
Canonical candidate: notion-custom-blocks:reference/users
Source: https://developers.notion.com/custom-blocks/reference/users
Publisher: Notion; accessed 2026-12-22; author/version/update date not displayed.
Baseline: cc72b5ba62027ed57dc59861807265ed0a979dcc
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official original, read substantive lines 21–171 of 178, including declarations, profile getters/subscriptions, viewer identity, pagination and grants tables. No substantive images or video surfaced in extraction; visual completeness not independently certified. Lines 132–156 establish viewer-scoped listing and optional email; requesting email without access fails the whole requested page, rather than simply omitting email. Lines 157–166 distinguish grants.

## Distill
Synthetic grant ledger assignment picker needs only opaque assignee references and display names. A generic directory component requests email unnecessarily and interprets a failed listing as zero eligible assignees, disabling assignment even when ordinary listing is authorized. Request only needed fields (default email excluded), distinguish error from empty success, paginate using the returned cursor. Do not add a duplicate directory database or request additional grants merely to render the picker. This is a request-page failure boundary, not evidence of all workspace membership, successful authorization, or permission to retrieve personal data. If email is genuinely necessary, report the missing capability rather than silently treating absent email as valid. No actual user profiles accessed.

## Compare
Read full auto-20261217-1344-rich-text-mention-identity (display vs opaque identity), auto-20261222-0237-custom-block-archive-combined-grants (conjunctive grants for mutations), auto-20261220-1042-react-query-limit-replacement (subscription lifecycle), auto-20261217-0543-freeze-column-identity (presentation vs schema), and supervision/20261218-auto44-permission-scope-review (view vs authorization). General identity and operation-specific authorization principles are not new. Candidate distinction is optional enrichment causing failure of the entire list page rather than field-level omission. Latest tree screened user/viewer/profile/email filenames and target; no matching research filename found. Global semantic dedup and independent review pending; no slot assigned. No native test.

## Next
Independent reviewer check historical aliases for user listing, optional fields and permission failures; verify original completeness and novelty. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
