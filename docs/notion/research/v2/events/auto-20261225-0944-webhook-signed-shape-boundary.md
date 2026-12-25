# Signed payload versus event shape
Trace: AUTO-20261225-0944-WEBHOOK-SIGNED-SHAPE
Canonical candidate: github:makenotion/notion-sdk-js:README.md (related SDK sources; no unique credit)
Source: https://github.com/makenotion/notion-sdk-js/blob/f0b730fc01151ca8d0f85d9efa93deca774dad57/README.md
Publisher: Notion SDK maintainers; accessed 2026-12-25; publication date not verified.
Baseline: 254d3c985f9f874c1021927af46fe63b091627d5
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn and distill
Read the complete webhook verification subsection at pinned upstream commit, corroborated by current public README search. The example verifies raw text, parses JSON as unknown, and explicitly calls for shape validation before field access. The signing helper supports synthetic tests without a subscription. Whole README and linked setup guide not fully reviewed.
Candidate counterexample: locally sign the valid JSON object {} using a synthetic key. Signature verification can succeed even though no event ID or type exists. A handler that treats signature success as schema success may dispatch an undefined type or lose an event silently. A second case is signed invalid JSON: parsing itself can fail after signature success. These are logical examples, not executed SDK tests or claims about actual Notion deliveries. Use existing runtime validation before dispatch, not extra business databases. Applies to integration receiver and synthetic fixtures, not a guarantee about sender behavior or automation webhook actions.

## Compare
Read prior 0644 and 0744 events and the two historical webhook documents at the current baseline. Prior recent events concern crypto exceptions and binary view ranges, distinct from post-verification shape. Historical documents: docs/notion/research/notion-deep-study-auto-20261121-1938-webhooks.md, docs/notion/research/notion-deep-study-auto-20261123-1039-webhooks-delivery-integrity.md. No exact shape-validation phrase found by limited keyword check; semantic novelty remains unresolved. Global semantic dedup and independent acceptance pending. Latest related paths checked; target absent; no slot claimed.

## Next
Independent semantic comparison of shape/parse failure versus historical delivery integrity; if overlapping, consolidate without credit. Complete source coverage and use isolated synthetic tests if appropriate. No Notion/TEST, deployment, permissions, personal data, secrets or costs changed.
