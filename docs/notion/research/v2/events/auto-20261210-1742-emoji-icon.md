# Emoji and icon — research candidate
Date: 2026-12-10
Source: https://developers.notion.com/reference/emoji-and-icon (redirect from /reference/emoji-object)
Status: PARTIAL
Baseline: 2cd288a0c5ded09cdfaab60044555eb96eb24f59
Read: extracted official page lines 21–272, including four field/capability tables, emoji create/update examples, custom emoji response and mention, workspace restriction, lookup examples, native icon naming/color and write examples, external URL normalization. Visual rendering not independently checked. No live API calls.

Evidence: lines 27–36 distinguish read/write variants and exclude file_upload writes for callouts. Lines 138–159 require workspace-local custom emoji IDs and describe name lookup. Lines 224–233 describe native icon canonical naming and default gray. Lines 270–272 describe external built-in icon URLs returning native icon objects on readback.

Candidate counterexample: a synchronization engine compares the submitted external icon object with the returned native icon object using raw JSON equality. A successful write may be misclassified as drift, triggering repeated writes. Hypothesis: compare canonical semantic representation, with explicit type conversion only for documented built-in icons; preserve unrelated external URLs. Positive synthetic case: built-in pizza_blue.svg returns native pizza/blue; negative case: arbitrary external URL must not be normalized to native icon. Not executed; global novelty unknown. Separate issue from expiring file URLs, but historical overlap not checked.

No formal R1–R10 credit. Pending original rendering verification, global semantic deduplication, independent acceptance and actual blocker function execution. Protocol and triage input blobs: eecdbd9d3ed604cb1c91b247c759f30f76c710b9, cb8097d0f20e131827339d5d9740d0aea0eb7ccb. No changes to production or schedules.
