# Hosted MCP attachment retrieval — type-specific positive control
Trace: AUTO-20261227-0843-MCP-ATTACHMENT-TYPE-CONTROL
Canonical candidate: github:makenotion/notion-mcp-server:issue:356
Source: https://github.com/makenotion/notion-mcp-server/issues/356
Author: omangels-odum; opened 2026-09-18; follow-up 2026-09-24; accessed 2026-12-27.
Baseline: ea05a6195abd09766e7b6d3c02db384afe367571
State: PARTIAL; slot: null; formal rounds: 0.

## Learn
Opened original issue, read rendered substantive lines 107–198 including reproduction, expected/observed outputs, controls, proposed remedies, related references and follow-up. Issue displayed open, no linked development branches or PRs. Visual completeness and linked documents not independently certified. Report concerns hosted MCP, not the local repository implementation. Reporter observed image retrieval working while binary file blocks and file properties did not expose signed URLs; September follow-up reports failed attachment retrieval as well. This is user-reported evidence, not independent reproduction or proof of current behavior.

## Distill
Candidate new counterexample: an integration acceptance test uses a single image as its positive control for attachment reading. The image passes, so a mixed evidence packet containing a PDF and spreadsheet is marked fully readable although those file types have not been retrieved. The defect is invalid generalization of a positive control across representation and retrieval routes, not URL expiry or link/content confusion alone. Test each required attachment representation with actual content evidence; an unsupported or untested representation stays unknown. No extra business database required; use existing acceptance evidence. A failed binary control does not prove images fail, nor does a historical report establish current service behavior.

## Compare
Read in full auto-20261226-0342-mcp-file-link-content-boundary.md, auto-20261227-0636-file-refresh-target-drift.md and auto-20261216-1743-file-upload-attachment-expiry.md. The December 15 contract change recorded in the first event means September limitations cannot be asserted as current; discard the prior round's broad claim of no binary retrieval path. This event focuses on test coverage across attachment representations rather than link/content distinction, identity drift or attachment lifecycle. Local filename screening only; global semantic overlap and canonical aliases unresolved. No new unique source or formal slot claimed.

## Offline synthetic check
[{"required":["image","pdf","xlsx"],"verified":["image"],"expected":false,"actual":false},{"required":["image"],"verified":["image"],"expected":true,"actual":true},{"required":["image","pdf"],"verified":["image","pdf"],"expected":true,"actual":true},{"required":["pdf"],"verified":[],"expected":false,"actual":false}]
Four synthetic cases exercise coverage predicate only; no live MCP or Notion test.

## Next
Independent reviewer: read current supported-tools contract and verify representation-specific coverage against historical acceptance studies; distinguish September observation from December contract. No self acceptance, no Notion/TEST, deployment, permission, private data, secret, cost or schedule changes.
