# Retrieved file type is not upload provenance
Trace: AUTO-20270102-0440-FILE-ORIGIN-CLASSIFICATION
Canonical candidate: notion-guide:retrieving-files
Source: https://developers.notion.com/guides/data-apis/retrieving-files
Publisher: Notion; accessed 2027-01-02; publication/update date not displayed; examples use API 2026-12-01.
Baseline: 536c87070aaa3352ee1e78cdeb2782178684a68f
State: PARTIAL; slot: null; formal credit: 0.

## Learn
Opened official original, read rendered substantive lines 85–157 including both retrieval examples and three file variants. Lines 94–98 describe API-uploaded objects becoming file objects after attachment; lines 114–126 describe temporary signed download URLs; lines 139–155 show file properties returning file type and name. No substantive visual media visible in extraction; rendering completeness not independently verified.

## Distill
The retrieved file discriminator describes current representation, not a reliable record of whether a human or API originally uploaded it. The guide describes UI-uploaded files as file and explicitly says programmatic file_upload becomes file after attachment. Counterexample: an evidence review system routes type=file to a human-upload queue and type=file_upload to an automated-import queue. After attachment an automated import may be incorrectly routed as human-origin. Preserve actual provenance only when required, using existing ingestion records or a minimal explicit origin field; otherwise leave origin unknown. Do not infer uploader identity, trust, or authorization from the discriminator. This is a logical counterexample, not a live API observation. External references are a separate representation; their origin is not established by this guide.

## Compare
Read full auto-20261210-0840-file-object.md and auto-20261216-1743-file-upload-attachment-expiry.md at 536c87070aaa3352ee1e78cdeb2782178684a68f. They cover variants, signed URL expiry and attachment deadlines; do not claim those as new. Candidate distinction is loss of provenance inference after representation transition, not expiry or readiness. Also read previous completion-response-example event, which concerns mock acceptance rather than origin classification. Latest tree checked for related filenames and target absence; no slot claimed. Historical aliases and global semantic dedup remain unresolved.

## Next
Independent reviewer compare provenance/attribution historical cases and verify source completeness; merge or reject if overlapping. No live API test or Notion/TEST, deployment, permission, personal data, secret or cost changes.
