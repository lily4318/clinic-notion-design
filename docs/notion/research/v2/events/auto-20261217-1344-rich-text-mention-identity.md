# Rich text mentions — identity versus redacted display
Trace: AUTO-20261217-1344-RICH-TEXT-MENTION-IDENTITY
Actor: research-auto; canonical candidate: notion-api:rich-text; existing source.
Source: https://developers.notion.com/reference/rich-text
Publisher: Notion; accessed 2026-12-17; publication/update date not displayed.
Baseline: 19d5720945924d2f6fe495cbb27d1bfc4ea90eca
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Read current extracted original lines 21–386 of 393, including common fields, annotations, equation, six mention variants, text/link examples and limits pointer. Rendered visual/media completeness not independently established. Lines 132–155 and 207–231 document database/page ID retention with restricted title display; lines 293–330 document anonymous user display and an example retaining a user ID.

## Distill
Display labels are not stable reference keys. Two restricted database mentions can have the same fallback label but different IDs; the same page can have different labels across access contexts. A synthetic grant audit exporter that merges records by displayed mention label can collapse distinct referenced documents or split one reference after access changes. Use typed opaque reference identity where present, keeping display separate; do not add a duplicate business database just to compensate for a lossy exporter. This does not establish authorization, actual object existence, or permission to disclose identifiers. Missing ID stays unresolved. Date/template/link-preview mentions need their own semantics, not this ID rule. No actual personal data collected or access changed.

## Compare
Read pinned full auto-20261211-1644-rich-text-template-serialization.md: same source, general typed-versus-display loss already covered; its specific counterexample is dynamic placeholder versus literal text. This candidate concerns erroneous entity merging across restricted display, not template duplication. Read pinned full manual-20261211-property-object-verification-capability.md: general read versus write capability distinction already covered, specific example concerns wiki schema cloning. Do not claim these general principles as new. Local candidate novelty only; wider history and global semantic dedup pending. Latest tree checked for matching event filenames and related rich-text records; no matching mention-identity filename found. This is not a full semantic check.

## Offline synthetic test
Typed key for database/page/user with ID, otherwise unresolved; no live API calls. Four pair comparisons:
[{"a":{"type":"database","id":"A","label":"Untitled"},"b":{"type":"database","id":"B","label":"Untitled"},"expected":false,"actual":false},{"a":{"type":"page","id":"A","label":"Untitled"},"b":{"type":"page","id":"A","label":"Named"},"expected":true,"actual":true},{"a":{"type":"user","id":"A","label":"@Anonymous"},"b":{"type":"user","id":"B","label":"@Anonymous"},"expected":false,"actual":false},{"a":{"type":"date","label":"Today"},"b":{"type":"date","label":"Today"},"expected":false,"actual":false}]
4/4 matched expected. Narrow identity test only, not authorization or API behavior.

## Next
Independent review of overlap with existing typed serialization and identity studies, visual completeness and global dedup. No R slot until independently accepted. No formal/TEST, deployment, permissions, personal data or cost changes.
