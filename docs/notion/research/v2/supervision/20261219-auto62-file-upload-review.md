# AUTO-62 S01 independent textual review — 2026-12-19
Canonical: govuk-design-system:components/file-upload
Publisher: GOV.UK Design System team; first publication date unverified; component introduced June 2018.
Source: https://design-system.service.gov.uk/components/file-upload/
Auxiliary: https://design-system.service.gov.uk/components/file-upload/history/ and https://design-system.service.gov.uk/components/file-upload/nunjucks/
Status: PARTIAL; slot: null; formal credit: 0.

Read current returned main text, HTML/Nunjucks examples, reuse, error categories, improved component attributes, accessibility research, known gaps, recent changes, history and returned macro options. October 2025 v5.13.0 supports multiple selection; February 2026 v6.0.0 removes value option; May 2026 guidance distinguishes attributes on native input and enhanced button. Visual/interactive and full macro completeness unverified.

Independent comparison: read AUTO-62 historical full text and its 20261219 index, plus three existing events file-upload-state, file-upload-attachment-expiry, list-file-uploads-connection-scope. Historical AUTO-62 already distinguishes upload success from document validity; previous proposed attachment count versus required evidence is a specialization of that principle, not established novel. Existing events address readiness, expiry and enumeration scope respectively.

Candidate distinct boundary: a mandatory evidence field is visually marked required but the enhanced upload control does not announce the native required attribute to screen readers, per official guidance. A synthetic applicant using assistive technology may only discover the requirement after submission. Explicit accessible label/hint and specific error feedback should communicate mandatory evidence before submission; do not assume native attribute alone suffices. Applies only where evidence is genuinely mandatory and accessibility behavior is verified; optional evidence must not be labeled mandatory. No extra database required. This is a hypothesis, not a Notion behavior claim. Global novelty unverified; compare historical accessibility/error guidance before any slot assignment.

Next: independently compare accessibility requirement communication with historical error and input research; verify visual and interactive examples. AUTO-62 existing index retained; no new historical coverage claimed. No self-acceptance. Research only; no production, TEST, permissions, deployment, personal data, secrets, costs or schedule changes.
