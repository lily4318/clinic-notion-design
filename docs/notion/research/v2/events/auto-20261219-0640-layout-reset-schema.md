# Layout reset is not schema rollback
Trace: AUTO-20261219-0640-LAYOUT-RESET-SCHEMA
Actor: research-auto; State: PARTIAL; slot: null; formal rounds added: 0.
Canonical candidate: notion-help:layouts (existing source).
Source: https://www.notion.com/help/layouts
Publisher: Notion; accessed 2026-12-19; author/update date not displayed.
Baseline: b1b9ee261fc7efce31ab8a272dfc12fbd75e542f

## Learn
Opened official original; substantive text lines 84–237 of 327, builder, heading, property group, details, settings, apply/reset, module creation/movement. Lines 137, 168 and 209 describe creating properties inside layout builder; line 197 explicitly states reset does not delete properties. Images at 94,102,128,182,198,202,220,229 not visually inspected. No full-media claim.

## Distill
Presentation reset is not schema rollback. Synthetic counterexample: a grant register already has Approved amount; during layout experimentation the designer creates an extra amount property rather than selecting the existing one. Resetting the page layout does not remove the extra property. Repeated experiments may leave redundant schema even when the presentation appears restored. Prefer selecting existing properties when arranging modules; distinguish presentation acceptance from schema acceptance by comparing property identities before and after a proposed change. Do not automatically delete extra properties: they may contain values or have dependencies. This is a design inference, not evidence of a live defect. The source does not establish whether an unapplied or cancelled edit persists, or how undo/API operations behave.

## Compare
Read full historical auto-20261218-1742-page-layout-scope (same canonical source; database-wide layout versus view scope), 20261121-1338-database-properties, AUTO-119 20261122-0635, 20261114-1043 database-properties, auto-20261218-0443-update-schema-size and manual-20261211-property-object-verification-capability. Existing display/data distinction, schema limits and minimal design overlap; none explicitly states the reset-versus-schema-rollback counterexample. Latest prewrite tree and layout/reset filename matches checked; no target collision, no formal slot assigned. Global semantic dedup and independent review pending.

## Next
Independently inspect source images and historical aliases; evaluate whether reset counterexample is genuinely distinct from general display/data separation. No native test or formal recognition. No Notion/TEST, deployment, permissions, personal data, secrets or cost changes.
