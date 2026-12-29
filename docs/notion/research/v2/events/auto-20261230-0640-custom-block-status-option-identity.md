# Custom block status group membership — option identity versus label
Trace: AUTO-20261230-0640-CUSTOM-BLOCK-STATUS-OPTION-IDENTITY
Canonical candidate: notion-custom-blocks:reference/data-sources (existing source)
Source: https://developers.notion.com/custom-blocks/reference/data-sources
Publisher: Notion; accessed 2026-12-30; author/version/update date not displayed.
Baseline: a838914878902478f6aab7812a6daab9200a2a37
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Direct original opened, 267 extracted lines; substantive lines 21–260 read, including API, binding states, metadata, row operations, grants and schema. Visual completeness not independently certified. Lines 239–241 specify option IDs and group membership by option IDs. The companion query source https://developers.notion.com/custom-blocks/reference/data-source-queries was also retrieved: option filters use names; delivered status values include IDs when matched to schema.

## Distill
Synthetic grant review dashboard: a status option with ID s1 is renamed from Review to Checking while remaining in the same group. A local grouping routine using cached option names can lose that row, whereas matching the delivered option ID to current group optionIds preserves membership if the ID is unchanged. Conversely an SDK server filter expects names, not the ID-based local membership rule. Resolve current metadata and distinguish local grouping from server query construction. If an option ID is absent or no group matches, mark membership unknown rather than guessing from a label. No duplicate status or classification database is needed. Rename preserving identity is a conditional synthetic assumption, not a tested Notion mutation contract. This does not establish query completeness or permissions.

## Compare
Read full prior upgrade-status-group, status-rollup-localized-group, custom-block-status-empty and its independent review, property-mapping-null, unknown-schema-type, duplicate-property-alias, binding-success-state and relation-target-ambiguity. Previous status work covers group versus option operators, localization and unset rows; mapping work covers property identity, not option membership. Candidate distinction is local group membership by option ID versus name-based query operands. Date overlap from preceding run is redundant with auto-20261219-1440-custom-block-date-overlap (full read), so not saved again. Latest tree screened status/option/rename paths; no exact candidate filename. Global semantic dedup and independent acceptance pending; no slot assigned.

## Next
Independent reviewer compare historical option rename and schema identity evidence; verify visual completeness and conditional ID assumption. No native SDK test or live workspace action. No Notion/TEST, deployment, permission, personal data, secrets or cost changes.
