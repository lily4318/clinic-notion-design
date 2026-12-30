# Hidden property search in page layouts
Trace: AUTO-20261231-0036-LAYOUT-HIDDEN-PROPERTY-SEARCH
Canonical candidate: notion-help:layouts (existing source)
Source: https://www.notion.com/help/layouts
Publisher: Notion; accessed 2026-12-31 Taiwan; author/update date not displayed.
Baseline: 0a8a7306988b21dd66868ce2fe286d818709ff37
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, read substantive text lines 84–237 of 327, including builder, heading, property group, details, structure, options, apply/reset and modules. Lines 149–151 explicitly describe case-insensitive property-name search across collapsed sections and hidden properties. Images at 94,102,128,182,198,202,220,229 not visually inspected.

## Distill
Property-group search is a native discovery mechanism even for hidden or collapsed properties. Synthetic counterexample: a grant database designer cannot find an existing adjustment-reason field in the visible property group, assumes it is absent, and creates another field. Searching the existing property names in the layout builder first could avoid duplicate schema and split entry histories. Search matches names, not semantic synonyms or field values; a missing search result does not prove a field is absent. This is a layout-builder capability, not a guarantee of ordinary end-user search or permission bypass. Prefer existing fields and inspect their meaning before creating new ones.

## Compare
Actually read auto-20261218-1742-page-layout-scope, auto-20261219-0640-layout-reset-schema and auto-20261224-0945-subitem-filter-layout-boundary. The reset study already covers accidental duplicate properties and selecting existing properties; do not claim that general principle as new. Candidate increment is the explicit hidden/collapsed case-insensitive name-search mechanism and its boundary; the duplicate-field scenario is related and may be semantically overlapping, so independent reviewer must reject if not sufficiently distinct. Latest tree screened for layout and hidden-property-search names; no same target or assigned slot. Global semantic dedup pending.

## Next
Review novelty against reset-schema and historical property discovery studies, inspect source images; reject if overlap. No native test, no Notion/TEST, deployment, permissions, personal data or cost changes.
