# Formula replay binding — bounded research
Date: 2026-12-11. Actor: research-auto.
Canonical candidate: notion-api:property-object
Source: https://developers.notion.com/reference/property-object
Publisher: Notion; publication date unknown.
Baseline: 41b6deab8cc285b953d5c01e6588a234c914131d
State: PARTIAL; slot: null; formal rounds: 0.
Read extracted lines 21–894 of 1601; remaining relation and later sections and visual completeness not checked. Evidence: lines 37–43 stable property ID across rename; 420–429 formula input name resolution and saved ID binding.
Distillation: a saved formula survives a rename because its reference is ID-bound. Replaying an old name-based formula after a rename and reuse of the old name may bind to a different property. This is a hypothetical migration failure, not a demonstrated Notion defect. Preserve intended dependency identities, resolve destination mappings and verify before replay; do not assume source IDs transfer across data sources. Missing or ambiguous mapping must block replay. Do not rewrite arbitrary formula strings with naive regex.
Local comparison: fully read AUTO-139 (empty/zero and formula result semantics), AUTO-145 (schema visibility/permissions), and 20261114 database properties (display and relation integrity). None of these three records describes stale formula text rebinding after name reuse. Global novelty remains unknown.
Offline narrow test: resolve=(schema,name,expected)=>schema.find(x=>x.name===name)?.id===expected?"MATCH":"BLOCK"; synthetic same-schema cases: unchanged name/id, old name reused by different ID, old name absent. Results: [{"expected":"MATCH","actual":"MATCH"},{"expected":"BLOCK","actual":"BLOCK"},{"expected":"BLOCK","actual":"BLOCK"}]. These test the proposed guard, not the Notion parser or API.
Next: compare historical formula migration and property identity records; complete remaining original sections; independent review. No production/TEST or schedule changes.
Input blobs: {"v2/protocol.md":"298810d83afe7eb9fbe9e3dcfdb86f26d94c3b3e","notion-deep-study-auto-20261123-0343-formula-empty-zero-audit.md":"c2f72d6b3dea1cb68f5588ef37ee1f731f68bd5e","notion-deep-study-auto-20261123-0936-retrieve-data-source-schema-permissions.md":"6ecb3e60308230849d22a467aab42d451b4646dc","runs/auto-20261114-1043-database-properties.md":"9bf0c6cf72b6e9fdf7fdbfc3531ad6719b8005d3"}
