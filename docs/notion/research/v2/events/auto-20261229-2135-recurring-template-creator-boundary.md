# Recurring template — creator versus responsibility
Trace: AUTO-20261229-2135-RECURRING-CREATOR
Canonical candidate: notion-help:automate-work-repeating-database-templates
Source: https://www.notion.com/help/guides/automate-work-repeating-database-templates
Publisher: Notion; accessed 2026-12-29; author and publication/update date not displayed.
Baseline: a5475def94629b29a784bf480017f66436bf9fe4
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official guide (tracking-query variant), read substantive text lines 84–173, including setup, recurring tasks, reports, meetings and other uses. Images at 93,104,107,121,144,154 not inspected. Linked sources excluded. Lines 156–157 explicitly identify Notion automation as Created By for recurring templates and advise adjusting filters. No live workspace access.

## Distill
Creation provenance and business responsibility are distinct. Counterexample: a monthly grant reconciliation checklist is automatically generated and assigned to administrative role A, but a personal queue filters Created By = A. The item can be absent despite being assigned correctly. Prefer filtering the existing assignee property rather than adding a duplicate owner field or changing provenance. If the purpose is auditing manual creation, Created By remains appropriate; do not replace it with assignee. The source establishes creator attribution, not exact API actor IDs, access control, notification delivery or all automation types. The queue outcome is a logical inference, not native verification.

## Compare
Read full AUTO-142 (notion-deep-study-auto-20261123-0636-database-template-relation-repeat.md): addresses static assignee defaults, duplicate periodic records, blank reports, nesting and fixed dates; this candidate instead holds assignment correct and changes the creator-based filter. Read auto-20261229-0142-template-timezone-boundary.md: concerns calendar attribution rather than creator attribution. Filename screening of repeat/creator events performed at write time. Global source aliases and semantic overlap remain unverified; no unique source or slot claimed.

## Offline synthetic test
[{"creator":"automation","assignee":"A","creatorQueue":false,"responsibilityQueue":true},{"creator":"A","assignee":"A","creatorQueue":true,"responsibilityQueue":true},{"creator":"A","assignee":"B","creatorQueue":true,"responsibilityQueue":false},{"creator":"automation","assignee":"B","creatorQueue":false,"responsibilityQueue":false}]
These are synthetic predicate outputs only, not native Notion behavior.

## Next
Independent review of images, source aliases and semantic overlap; verify whether creator-based filters were previously studied. Reject if redundant. No self-acceptance. No Notion/TEST, deployment, permissions, personal data or cost changes.
