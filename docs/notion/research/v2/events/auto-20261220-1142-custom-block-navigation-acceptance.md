# Custom block navigation — accepted request versus completed destination
Trace: AUTO-20261220-1142-CUSTOM-BLOCK-NAVIGATION-ACCEPTANCE
Canonical candidate: notion-custom-blocks:reference/navigation
Source: https://developers.notion.com/custom-blocks/reference/navigation ; publisher Notion; accessed 2026-12-20; publication/update date not displayed.
Baseline: 8b5b7861efd42946e3026205c18bf9928b944870
State: PARTIAL; slot: null; formal credit: 0.
## Learn
Opened official Navigation, 84 extracted lines; read substantive lines 21–77 including API signatures, argument tables, internal and external navigation, error table, grants and related APIs. Visual completeness not independently verified; linked documents not counted. Lines 45–48 distinguish accepted internal navigation from destination loading, allow full-page fallback when peek unavailable, and warn that the originating block can close before its result arrives. Lines 55–72 describe external URL validation, viewer confirmation, timeout, cancellation suppression and grants.
## Distill
Synthetic counterexample: a grant review dashboard opens a case in a side peek and marks the case reviewed on navigation success. The destination may still be loading or may open full-page instead; the originating block may disappear before a response. Navigation acceptance is not evidence of reading or review completion. Keep review status tied to the existing explicit business action at the destination, not the navigation callback. Do not add a navigation audit database solely to infer review. Applies to custom-block SDK navigation; does not establish native linked-view behavior, destination load success, or persistence of any review. External navigation success likewise indicates initiation after approval, not successful destination load. Do not automatically retry viewer cancellation.
## Compare
Read in full auto-20261219-1040-custom-block-query-stale-error.md (query snapshot freshness, not navigation acceptance) and supervision/20261219-auto64-service-navigation-review.md (navigation group state versus business filter, not asynchronous navigation completion). Latest tree filename screening for navigation/external URL/peek/custom-block errors yielded these two related files. Local comparison suggests distinct mechanism, but global semantic dedup and source aliases remain unverified.
## Offline model
[{"accepted":true,"loaded":false,"reviewed":false,"naive":true,"explicit":false},{"accepted":true,"loaded":true,"reviewed":false,"naive":true,"explicit":false},{"accepted":true,"loaded":true,"reviewed":true,"naive":true,"explicit":true}]
The acceptance-only classifier produces two false positives; explicit review classifier produces none in these synthetic cases. This is a logical illustration, not a native SDK test.
## Next
Independent review of overlap with prior action-success and navigation studies; verify visual completeness and global dedup before assigning any slot. No Notion/TEST, deployment, permissions, private data or cost changes.
