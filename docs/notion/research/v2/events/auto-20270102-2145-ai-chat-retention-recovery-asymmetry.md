# AI chat retention — retained does not mean recoverable
Trace: AUTO-20270102-2145-AI-CHAT-RETENTION-RECOVERY-ASYMMETRY
Canonical candidate: notion-help:custom-data-retention-settings (existing source)
Source: https://www.notion.com/help/custom-data-retention-settings
Publisher: Notion; author/revision date not displayed; accessed 2027-01-02 Taiwan.
Baseline: 686612f9a6d10f1ed0fcc5a70d9cf4aff1b5d937
State: PARTIAL; slot: null; formal rounds and unique sources credited: 0.

## Learn
Opened official original and read substantive extracted lines 84–188 of 276, both tables and all eight sections. L94–98, 127–129, 148–164 distinguish chat deletion from page deletion: inactive AI chats skip Trash, are retained in Deleted, but cannot be restored; limited mobile cached copies may persist despite unavailability in Notion. Business can enable 90-day inactivity deletion; Enterprise minimum 30 days. Visual completeness not independently certified; linked pages not counted.

## Distill
Retention, recoverability and local residual copies are three separate predicates. Synthetic counterexample: an administrator expects a retained inactive agent chat containing the rationale for a fictional grant reconciliation to be recoverable in the same way as a deleted page. The chat can be within retention yet have no supported restore route; a residual mobile cache is neither a supported recovery mechanism nor proof of server availability. Conversely lack of access in Notion is not proof that every local copy has vanished. For a durable non-sensitive decision, record the necessary rationale in the existing authorized decision record at decision time rather than relying on chat retention. No new database required. Do not copy sensitive chat contents, attempt cache extraction, or change retention settings. This is a synthetic design inference, not a live test or a legal retention guarantee.

## Compare
Full text read in this run: AUTO-158 delete-block-trash-semantics; auto-20261216-1340-trash-page-restore-parent-boundary; auto-20261224-0640-retention-retroactive-transition; auto-20261224-1844-property-access-restore-boundary; auto-20261226-0144-database-version-restore-scope (and three other deletion/retention events). The same-source retroactive event already explicitly states that AI chats skip Trash and cannot be restored; neither fact is new. Candidate delta is the three-way distinction including documented residual mobile cache, and the decision-record design counterexample rather than policy shortening. Local filename screening found no separate chat retention/recovery event; global semantic overlap and aliases remain unverified. No independent slot claimed.

## Next
Independent reviewer compare chat lifecycle and local-cache knowledge across historical aliases, verify source completeness and assess whether the combined counterexample is genuinely distinct. No self-validation. Research only; no Notion/TEST, deployment, permissions, personal data, secrets or fees.
