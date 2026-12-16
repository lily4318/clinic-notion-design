# Move a page — destination schema side effects
Trace: AUTO-20261216-1442-MOVE-PAGE-MISSING-PROPERTIES
Canonical candidate: notion-api:move-page (existing AUTO-157; not a new unique source).
Source: https://developers.notion.com/reference/move-page
Publisher: Notion; accessed 2026-12-16; update date not displayed; example API version 2026-12-01.
Baseline: 06190279bf51a0de9d9e8ef178555afa46fc4d33
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Read returned lines 110–717 of 844, including request/response examples and authentication, parent types and missing_properties section (694–696). Remaining tail and visual/interactive completeness not verified. No live API calls.

## Distill
Moving a page into a data source defaults to adding supported populated properties missing from the destination if the connection can edit its schema. The omit option avoids that addition, but still transfers supported values to compatible existing properties. Relations require a unique destination match by name and target, with both relations one-way. Unique IDs and verification values are not copied to a different property. Unmatched values may remain on the page without appearing in the destination.
Counterexample: a clerk moves a historical grant record to a consolidated data source expecting only a row move. With schema edit capability and default behavior, legacy populated fields may expand the shared destination schema for every record. Conversely, omit is not proof that every historical value is visible in the destination. For a task requiring migration, preselect necessary compatible fields and explicitly omit automatic additions; verify required values separately. Do not add redundant databases or infer that moving records is needed for ordinary linked views. This is a design hypothesis, not authorization to move pages or change schema.
## Compare
Read full AUTO-157 move-page-parent-type and AUTO-144 data-source-query-migration. AUTO-157 covers parent types, access, view visibility, business relation verification and retry; AUTO-144 covers query migration and incomplete results. Neither states the missing_properties default schema expansion or omit-versus-value-transfer distinction. Local filename check found these two related historical files only; global semantic and alias coverage remains incomplete. Existing source, no slot claimed.
## Next
Independent reviewer verify lines 694–696, remaining source sections and historical semantic overlap. Preserve PARTIAL until completeness and independent acceptance. No Notion/TEST, deployment, permission, personal data or cost changes.
