# Versioning — generated record links are not identity
Trace: AUTO-20261211-0440-VERSIONING-GENERATED-LINKS
Canonical candidate: notion-api:versioning (existing source)
Source: https://developers.notion.com/reference/versioning
Publisher: Notion; author and publication date unknown; accessed 2026-12-11.
Baseline: 04d84980aae0c4cd59576bbb973e4e74054e2490
State: PARTIAL; slot: null; formal rounds: 0.

Read extracted lines 21–101 in full: header and SDK examples, text/rich_text JSON examples, additive changes, link formats, opaque identifiers, error messages, limits, ordering, beta flags and SDK FAQ. Inline latest-version values at lines 27 and 67 remain absent; visual completeness not independently checked.

Evidence: lines 73–74 distinguish generated record links, whose domain/path may change, from user-authored links preserved as written. The documented June 2026 change is an example. Use record IDs rather than parsing generated links.

Counterexample: an integration stores generated page URLs as unique keys. After a domain/path migration, the same page enters the queue twice despite unchanged API version. Use the stable record ID as identity, retain URL only as display metadata; do not rewrite user-authored URL properties. This is a candidate design rule, not a claim about the clinic system.

Local comparison: read manual-20261209-1107-unblock-versioning.md (825cd643b7b0a930873030d6b7dc4516641f5385), whose counterexample is obsolete beta flag skew; read auto-20261210-0340-api-intro.md (5882c15ded79d71f4de6e925c323309919386b2b), whose counterexample is dashed/undashed UUID duplication. Both share identity/compatibility principles; this candidate concerns generated URL migration, not UUID formatting or beta flags. Global novelty remains unknown.

Synthetic JS checks actually executed: distinct generated URLs for same ID; same stable key across URL migration; different IDs remain distinct even with identical display URL. Results: [true,true,true]. These checks illustrate the local identity rule only, not live API behavior.

Next: compare historical link/identity migration evidence and verify missing inline original values; independent acceptance and global dedup pending. No formal credit, production changes or fees.
