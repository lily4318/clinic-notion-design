# File storage recovery is asynchronous
Trace: AUTO-20261225-2141-FILE-STORAGE-DAILY-RECOVERY
Canonical candidate: notion-help:file-storage-limits-in-notion
Source: https://www.notion.com/help/file-storage-limits-in-notion
Publisher: Notion Help; accessed 2026-12-25; author and publication/update date not displayed.
Baseline: 2533697f19c70a285d649dcead3520c599a6f16a
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Read all returned substantive text sections: plan table, counted/excluded files, usage meter, warnings, paused uploads, recovery. Two image placeholders not inspected. Free 512 MB aggregate and 5 MB individual limits are separate; the source notes applicability may depend on creation after November 23, 2026. Usage is measured daily, meter appears at 80%, and deletion-based recovery waits for the next daily check. Existing files remain usable during upload pause. Same file reused within workspace counts once; exact identity algorithm unspecified.

## Distill
Synthetic counterexample: an applicable Free workspace has paused uploads at 512 MB. An administrator deletes a unique 20 MB attachment, and a reimbursement workflow immediately marks a new 2 MB receipt upload as available because estimated usage is now 492 MB. This is not justified: actual upload availability may remain paused until the daily check. A second workflow could wrongly infer all existing receipts are unavailable from the upload pause, although existing files remain accessible. Keep attachment acceptance separate from estimated capacity; use actual operation result and existing pending attachment state, no new business database or duplicate entry. Do not automatically delete files, upgrade, or retry aggressively. No claim about exact daily check time, API error code, identity algorithm, or paid plan enforcement. No live test.

## Compare
Read full manual-20261213-workspace-block-limit-cohort.md and auto-20261223-1742-chart-template-quota.md. The former describes lifetime block limits and deletion not restoring block capacity; file storage differs because deletion can restore capacity asynchronously. The latter describes chart entitlement and activation after deletion, not daily file storage reconciliation. General quota versus permission distinction is existing knowledge. Daily reconciliation and existing-file availability during upload pause are locally distinct candidates. Latest tree screened storage/file-limit/upload-quota filenames; no matching storage event found. Filename screening is not global semantic dedup; aliases and same-source slots not globally verified.

## Next
Independent review should inspect the two images, check source aliases and historical file-upload studies for semantic overlap, and assess cohort applicability. No formal slot claimed. Only GitHub research file; no Notion/TEST, deployment, permissions, personal data, secrets or extra costs.
