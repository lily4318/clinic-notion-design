# Parent object — database restore asymmetry
Trace: AUTO-20261214-0242-PARENT-CREATE-ASYMMETRY
Canonical candidate: notion-api:parent-object (existing source)
Source: https://developers.notion.com/reference/parent-object
Publisher: Notion; accessed 2026-12-14; publication date unknown; latest API version described, exact version not stated.
Baseline: c0b3c95416b820864a9b8fc4c624e33eefb795ee
State: PARTIAL; slot: null; formal credit: 0.

Read extracted original lines 21–129 of 136, all six parent types, tables and JSON examples. Visual rendering not independently checked. Lines 27–38 distinguish retrieval from creation: databases may be observed under workspace, block, page or wiki data source; public API database creation currently requires page parent.

Distillation: a valid observed database parent is not necessarily a valid create input. Synthetic counterexample: backup captures a workspace-root database and restoration blindly replays its workspace parent. The documented create contract excludes that parent; successful inventory is not proof of restorability. Preserve observed metadata, require an explicitly chosen supported page destination before planning creation, and flag topology change rather than silently flattening. A page parent is only a necessary type condition, not proof of permission or successful creation. No extra business fields required.

Local comparison: full pinned parent-scope-ambiguity event distinguishes identical workspace representations across administrative scopes; it already notes read/create distinction but its concrete counterexample concerns scope inference. Full pinned move-page-parent-type AUTO-157 concerns moving pages, not database creation. This is a narrow candidate refinement; global novelty and other historical overlap remain unresolved. No live API test. Seven current core tree SHAs recorded below; comparison against previous approved core snapshot not completed, changed core contents not certified.

Next: independent reviewer compare database creation and backup/restore historical evidence, verify visual completeness and decide redundancy. Do not count as R1 or new source. No formal/TEST, permissions, deployment, personal data or cost changes.

Input blobs: {"AGENTS.md":"e541f9d79fcb7a28126f70ebafe290ad0bc349b6","README.md":"51c750119a207e195b675f0613f43cbde9956d67","docs/notion/AGENTS.md":"2ea2873a4a2d2930c68d5fb477c685f3ae01a462","docs/notion/acceptance-status.md":"7a04c3452f913ee38262dd0c841538a8baf5ee98","docs/notion/decision-log.md":"f7bd5c93b9fa184b33a14e03a0c33606f05b0596","docs/notion/research/notion-deep-study-auto-20261123-2136-move-page-parent-type.md":"b4c61c6ee726215fb9bc2c8e394ef1948c71689c","docs/notion/research/v2/events/auto-20261211-1338-parent-scope-ambiguity.md":"0405b6815fde6aecf8271c4244d549c4d602f1bc","docs/notion/research/v2/protocol.md":"e0b88a15523c0f4759d18882f8a74d7d5cb42932","docs/notion/sources.md":"4cb54a075ad9243054d899ec715ca2a68140dd80","docs/system/source-of-truth.md":"a26ac4c914f3e5e853464d9f0515033f2e3d62c0"}
