# Custom emoji — workspace-scoped migration
Date: 2026-12-11
Canonical candidate: notion-api:emoji-and-icon
Source: https://developers.notion.com/reference/emoji-and-icon
Author: Notion documentation; publication date unknown; examples API version 2026-12-01.
State: PARTIAL; slot: null; formal credit: 0.
Baseline: 3806e1859ad860c8103a0b36fe9a7074bd93ee67

Read extracted original lines 21–272 including four tables, all examples and sections. Visual rendering not independently verified. Lines 138–159 establish workspace-local IDs and name lookup. A migration that copies a valid source emoji ID into another workspace can fail validation; resolve within the destination integration's workspace and confirm intended identity before writing. Name matching alone is not proof of equivalent image. Missing mapping should remain unresolved, not silently substitute. This is a proposed migration policy, not a claim about uniqueness of names or actual API test results.

Local comparison: read three pinned events (input blobs below). Original emoji event already records workspace restriction but its counterexample concerns external/native readback drift. Target-write event concerns callout capability, not workspace resource identity. Authentication event concerns actor attribution; workspace scoping may overlap at a general level. Global novelty remains unknown. This completes the previous unsaved workspace migration candidate rather than claiming a new source.

Executed synthetic JS gate: (target,selected)=>!selected?"UNRESOLVED":selected.workspace!==target?"REJECT_SCOPE":!selected.confirmed?"REVIEW_IDENTITY":"ELIGIBLE"
Cases: [{"expected":"REJECT_SCOPE","actual":"REJECT_SCOPE"},{"expected":"ELIGIBLE","actual":"ELIGIBLE"},{"expected":"REVIEW_IDENTITY","actual":"REVIEW_IDENTITY"},{"expected":"UNRESOLVED","actual":"UNRESOLVED"}]. Four cases passed; no live API call. Eligibility is not proof of write success. Workspace and confirmation are synthetic metadata, not claimed API response fields.

Inputs: {"docs/notion/research/v2/events/auto-20261210-1742-emoji-icon.md":"db0969b8567e48112626b9ea8de7edcb59e0579a","docs/notion/research/v2/events/manual-20261210-simplified-emoji-target-write.md":"86c422c796ccb7060e017af88549910e9dfb53ec","docs/notion/research/v2/events/auto-20261209-1941-authentication.md":"c35f4e666e898c0bfc9e79d16fa262e136eeebda"}
Next: independent reviewer compare historical workspace/resource mapping and identity rules, verify original rendering and global dedup before any slot assignment. No production or schedule changes.
