# Independent review: status exclusion and unset rows
Trace: SUP-20261228-0007-STATUS-EMPTY
Source: https://developers.notion.com/custom-blocks/reference/data-source-queries
Publisher: Notion; author/update date not displayed; accessed 2026-12-28.
Target: ../events/auto-20261219-2038-custom-block-status-empty.md
Canonical candidate: notion-custom-blocks:data-source-queries; slot null; PARTIAL; credited rounds 0.
Baseline: 782200b9d9eebeeab2aed3508a35e7a36dfdcaad

Independent original text review: lines 20–305, API, subscriptions, options, filters, sorts, property support, date values, grants and related APIs. Tables and code read; visual/media completeness not independently certified. Lines 166–168 confirm negative group filtering retains unset rows and positive group filtering matches listed groups. Lines 124,131,161 support separate conditions in an AND group and explicit nonempty checks. Existing target already establishes positive selection versus negative selection; do not count that distinction again. Related group-exact event concerns People membership, not this predicate.

Additional synthetic boundary: an exception queue intended to include unclassified records but exclude completed records should retain unset rows; a financial total for classified outstanding records should not. For the latter, combine the existing negative group condition with a separate status isNotEmpty condition inside AND, rather than adding a second status field. This preserves the exclusion policy while excluding nulls. Synthetic model only, not native SDK validation. For rows [To-do, In progress, Complete, null], exception queue expects [0,1,3], classified queue expects [0,1]. Do not assume this is a new global semantic distinction.

Disposition: correctness supported; target remains PARTIAL, no independent complete-reading or global dedup acceptance. Local comparison of target and group-exact event completed; historical null semantics and other aliases remain pending. Next: compare historical null predicate evidence and validate whether the additional boundary is already covered; otherwise switch source. No live workspace, deployment, permissions, personal data or cost changes.
