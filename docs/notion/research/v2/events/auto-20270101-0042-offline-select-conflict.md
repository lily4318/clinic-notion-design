# Offline select-property conflict — business decision integrity
Trace: AUTO-20270101-0042-OFFLINE-SELECT-CONFLICT
Canonical candidate: notion-help:use-pages-offline
Source: https://www.notion.com/help/use-pages-offline
Publisher: Notion Help; accessed 2027-01-01; publication/update date not displayed.
Baseline: 3ee3c6ea58a387c8420102e8a694292cf1a36509
State: PARTIAL; slot: null; formal rounds added: 0; unique sources added: 0.

## Learn
Opened original official page, 273 extracted lines; read substantive text L84–187, including eligibility, downloads, database first-view coverage, unsupported blocks, synchronization, settings and FAQs. Image occurrences L101,117,145,173 not visually inspected. L154 distinguishes attempted text conflict resolution from competing offline select-property edits, of which only one can persist. L122 limits default database download to first 50 rows of first view; L182 distinguishes device-specific manual availability. These are separate constraints, not proof of transactional consistency.

## Distill
Synthetic counterexample: two reviewers offline change the same reimbursement decision from pending to approved and returned respectively. Both see a locally edited value, but the documented select conflict means one decision can disappear from the final property. Neither local success nor eventual convergence establishes preservation of both decisions or valid authorization. Minimal design: use existing responsible reviewer and review status, reserve final decision for designated reviewer after reconnecting and checking current state; offline drafting remains possible. If independent decisions must both be retained, a single mutable select cannot represent them; separate decision records may be justified by that actual requirement, not by default. Online operation alone does not guarantee atomic compare-and-set, and the source does not specify which edit wins, conflict notification, audit retention or status-property equivalence. No native test.

## Compare
Read current historical notification-active-page (delivery versus acknowledgment), large-database-insertion-position (UI observation versus record existence), board-release-conflict (mirror Select divergence), and two synthetic concurrency JSON probes (research artifact concurrency, not Notion offline semantics). These are distinct from competing offline edits to the same property. Prior conversation identified this candidate but no saved event was located by filename. Latest tree scan for offline/use-pages-offline/select-conflict returned no matches. Local comparison only; aliases and global semantic novelty not established.

## Next
Independent reviewer should inspect source images, check historical semantic aliases and distinguish actual select behavior from other property types. No self-validation or R assignment. No Notion/TEST, deployment, permissions, personal data or cost changes.
