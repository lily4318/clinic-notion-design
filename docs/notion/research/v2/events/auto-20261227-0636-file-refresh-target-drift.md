# Retrieving existing files — refresh target drift
Trace: AUTO-20261227-0636-FILE-REFRESH-TARGET-DRIFT
Canonical candidate: notion-guide:retrieving-files
Source: https://developers.notion.com/guides/data-apis/retrieving-files
Publisher: Notion; accessed 2026-12-27; update date not displayed; examples use API 2026-12-01.
Baseline: 1f04fb8062d1c032fe50885486a5f6b90b17aecc
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened official original, rendered lines 84–157, including all substantive sections and both curl/JSON examples. The guide distinguishes external, hosted and upload objects; attached API uploads become hosted file objects. Lines 102–126 show block retrieval and one-hour signed URL refresh; lines 127–155 show page property retrieval with an array of named files. Visual completeness and linked documents not independently checked.

## Distill
Refreshing a signed URL is not equivalent to recovering the original attachment if the parent record changed meanwhile. Synthetic counterexample: a reimbursement export queues the first file of a files property (receipt A); before execution an operator replaces or reorders attachments. A fresh page read returns a valid URL for receipt B at index zero. Download succeeds but exports the wrong evidence. This is an inferred downstream failure, not a documented Notion bug. The guide's property example exposes name and URL, not an immutable per-file ID; do not assume name or array position uniquely identifies a file. For latest-state exports refresh and use current attachments; for snapshot-specific exports require independently established identity/content evidence or mark the original unresolved. Do not silently substitute current content. Use existing record and job context; no new business database required. A stable page locator alone is insufficient for snapshot semantics.

## Compare
Read in full auto-20261210-0840-file-object.md (expired cached URL; refresh stable resource locator) and auto-20261216-1743-file-upload-attachment-expiry.md (uploaded but not attached). This candidate specifically challenges refresh success when the attachment changes, not expiry or upload completion. Local filename screening only; aliases and global semantic dedup incomplete. No new unique source claimed.

## Next
Independent reviewer: compare attachment identity and concurrent replacement history; verify actual file object contract and snapshot-vs-latest export semantics. No native API or offline execution test performed; counterexample is a reasoned synthetic scenario. No formal recognition. No Notion/TEST, deployment, permissions, personal data, secrets, cost or schedule changes.
