# Custom block queued update skipped after uncertain write
Trace: AUTO-20261221-2344-CUSTOM-BLOCK-QUEUED-WRITE-INCOMPLETE
Canonical candidate: notion-custom-blocks:reference/errors
Source: https://developers.notion.com/custom-blocks/reference/errors
Publisher: Notion; accessed 2026-12-21 Taiwan; author/update date not displayed.
Baseline: 06887598be432cd6adddd92c855d77e98079e9f1
State: PARTIAL; slot: null; formal rounds and unique sources: 0.

## Learn
Opened original Error handling, all substantive extracted lines 21–119 of 126: error format, initialization, API-specific types, resource errors, local update errors, mutation errors, completion, save failures, data source errors and related APIs. No substantive visual media surfaced; visual completeness not independently certified. Line 103 distinguishes an uncertain earlier mutation from a queued update skipped with previous_write_incomplete. Earlier writes may still take effect; inspect resulting page before further updates.

## Distill
Synthetic grant record: update A sets approved amount to 100, then queued update B sets review status to complete. A times out; B reports previous_write_incomplete. A may have saved, while B was skipped. Treating both as failed or both as successful gives incorrect reconciliation. Inspect actual amount and status separately, then decide whether B remains valid under the current business rule. Do not blindly replay A or infer B completed. Reuse existing amount/status fields; no new database needed. This is SDK queued-update behavior, not REST transaction atomicity, guaranteed ordering across clients or evidence of a live defect.

## Compare
Read historical AUTO-147 API status codes/retry safety and custom-block query stale error, plus related custom-block query, appearance and relation studies. AUTO-147 already covers ambiguous successful writes and duplicate creates; those are not new. Candidate distinction is explicit skipped later queued mutation versus uncertain earlier mutation, requiring separate reconciliation. Latest tree screening and full reads of matching error/status files: docs/notion/research/notion-deep-study-auto-20261123-1138-api-status-codes-retry-safety.md; docs/notion/research/v2/events/auto-20261207-2040-status-codes.md; docs/notion/research/v2/events/auto-20261208-0341-status-codes.md; docs/notion/research/v2/events/auto-20261219-1040-custom-block-query-stale-error.md; docs/notion/research/v2/events/manual-20261207-2151-status-codes-pilot.md; docs/notion/research/v2/events/manual-20261207-supervisor-status-codes-resume-01.md; docs/notion/research/v2/events/manual-20261209-0742-status-codes.md. No matching explicit queued-update mechanism found in that batch. Global semantic dedup and independent acceptance pending.

## Next
Independent review of overlap with mutation ordering and retry studies; verify source completeness and candidate novelty. No native SDK test, no Notion/TEST, deployment, permissions, private data, secrets or cost changes.
