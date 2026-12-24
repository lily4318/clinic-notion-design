# Workspace export — download lifetime versus preparation time
Trace: AUTO-20261224-2240-EXPORT-LINK-EXPIRY
Canonical candidate: notion-help:export-your-content
Source: https://www.notion.com/help/export-your-content
Publisher: Notion Help; accessed 2026-12-24; update date not displayed.
Baseline: 57d2f72a870c2f2fa3a50ea37c3e200136a779c2
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened official original, 400 lines; read substantive L84–305 including FAQ. L259–262 states workspace export download links expire after seven days, preparation may take up to 30 hours, and delivery switches to in-app inbox if email notifications are disabled. L272 warns reupload does not instantly recreate workspace. Screenshots not visually inspected; no actual export.

## Distill
An export request is not a durable backup, and a ready notification is not evidence of local retention. Synthetic counterexample: a grant archive operator requests a workspace export before a holiday, receives a ready notification in the in-app inbox rather than email, and returns after the link has expired. The request and notification exist but the archive has not been acquired. Distinguish requested, ready, downloaded and verified artifacts; use the existing archive workflow rather than adding a business database just to track a one-off download. Do not infer the precise expiry clock start, guaranteed processing SLA, or admin API link lifetime from this UI text. No permission or notification settings change.

## Compare
Read four same-source events dated 2026-12-21: PDF format fallback, view scope, HTML resolved comments, Markdown callout HTML. They address artifact format, coverage, discussion preservation and serialization, not acquisition timing or notification channel. Candidate delta is expiring delivery capability before actual acquisition; global semantic dedup remains pending. Same canonical source, no slot assigned. Filename scan is not semantic dedup.

## Next
Independent reviewer should compare file URL expiry and archive acquisition historical concepts, inspect screenshots, and reject if overlapping. Proposed cases: ready but not downloaded fails retention; downloaded but unreadable fails verification; verified local artifact satisfies acquisition only, not restoration. No native test. No Notion/TEST, deployment, permissions, personal data or cost changes.
