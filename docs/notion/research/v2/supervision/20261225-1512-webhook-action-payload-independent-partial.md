# Independent partial review — native webhook payload projection
Date: 2026-12-25 15:12 Asia/Taipei
Event: docs/notion/research/v2/events/auto-20261225-1144-webhook-action-payload-boundary.md
Event blob: bd4906a45bc0bbe9409859e45cc6affae02e01c4
Baseline: 517bd02a47e4b77376fdd9aa8da37fb621980700
Canonical candidate: notion-help:webhook-actions
Original: https://www.notion.com/help/webhook-actions (Notion Help; revision date unknown; accessed 2026-12-25)
State: PARTIAL; slot: null; formal increment: 0.

Independent review of event and all substantive English text sections (eligibility, setup, failure, limits, enterprise disable). Traditional Chinese equivalent cross-check is not a second source. Three image placeholders were visible but image content not inspected; no native execution.

Correctness: property selection is documented for database automation; database button properties cannot be selected. This does not establish the exact default payload or that all properties are absent. Page body is excluded from native action transmission. Custom headers do not establish configurable body projection. The event's two counterexamples are supported as design risks, not demonstrated runtime failures.

Boundary test (synthetic, not executed): compare an automatic notification and a manual button with a contract requiring only an existing approval-status property. The documented difference prevents assuming equivalent configurable projection. A body-only approval note cannot be sent directly by the native action. Avoid adding duplicate fields unless required by the business contract. No actual data or external endpoint used.

Novelty: these cases already belong to the reviewed event, not new independent counterexamples. Related supervision filenames checked before write; no global semantic deduplication established. No formal slot claimed. Preparation returned coverage 175, unloaded 0, no uncovered AUTO candidate; therefore switched to independent review. Next: inspect original images and compare generic historical automation records for semantic aliases, or switch to another pending event if unavailable. No production/TEST, deployment, permissions, personal data, secrets or costs changed.
