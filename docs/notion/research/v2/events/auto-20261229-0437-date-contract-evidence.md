# Current date contract — evidence boundary
Trace: AUTO-20261229-0437-DATE-CONTRACT
Canonical candidate: notion-api:page-property-values (alias to older property references unresolved).
Source: https://developers.notion.com/reference/page-property-values
Publisher: Notion; accessed 2026-12-29; update date and API version not displayed.
Baseline: daa2a124d7c0d8cc4fadf0ab4e89abc4c1e57588
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn and distill
Opened current official original, 1690 lines; inspected overview 26–54 and Date section 232–317 including schema, page read/write, property item and three examples. Other sections and visual completeness not reviewed. Current documentation confirms named IANA zone requires local datetime without offset, and omitted end/zone return null. Unlike historical 2021-12-14 changelog, current inspected section does not explicitly promise that every read returns null zone. Do not promote historical universal assertion to current contract; neither prove nor disprove current loss without native evidence. This is an evidence correction to 0340, not a new independent reading of the historical source.
Candidate counterexample: a migration classifier treats all null time_zone values as timed records with unknown original zone and demands manual timezone repair. The current official date-only example also returns null; a date-only grant deadline is a calendar label, not an instant requiring timezone recovery. Converting it to UTC midnight and displaying in a negative-offset zone can shift the displayed date to the preceding day. Distinguish empty date, date-only, timed offset, named zone. Preserve calendar labels unchanged; require business timezone only for actual time-dependent semantics. No additional database field for ordinary date-only deadlines. This is a proposed migration rule, not a claim of native Notion display behavior.

## Compare
Read latest related records: docs/notion/research/v2/events/auto-20261229-0142-template-timezone-boundary.md; docs/notion/research/v2/events/auto-20261229-0340-date-zone-roundtrip.md; docs/notion/research/v2/events/manual-20261211-property-object-verification-capability.md. 0340 concerns named-zone loss and seasonal recurrence, 0142 template business-day resolution, property-object verification concerns schema vs write capability. Date-only exclusion from named-zone writes already known; candidate distinction is migration classification of null zone, not that existing rule. Global overlap and aliases pending; no slot assigned. Latest filename screen and these related records do not constitute global dedup.

## Offline test
[{"date":{"start":"2026-09-15"},"kind":"DATE_ONLY","actual":"DATE_ONLY"},{"date":{"start":"2026-09-15T09:00:00-07:00","time_zone":null},"kind":"INSTANT_ZONE_UNKNOWN","actual":"INSTANT_ZONE_UNKNOWN"},{"date":{"start":"2026-09-15T09:00:00","time_zone":"America/Los_Angeles"},"kind":"NAMED_ZONE","actual":"NAMED_ZONE"},{"date":null,"kind":"EMPTY","actual":"EMPTY"}]
4/4 classification cases match. Simplified classifier for valid documented shapes only, not API validation or native testing.

## Next
Independent review of date-only migration novelty and source alias; verify current named-zone read contract only with authorized evidence, otherwise retain unknown. No Notion/TEST, deployment, permissions, personal data or costs.
