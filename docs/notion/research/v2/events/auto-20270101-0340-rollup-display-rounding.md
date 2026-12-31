# Rollup number formatting — display versus settlement arithmetic
Trace: AUTO-20270101-0340-ROLLUP-DISPLAY-ROUNDING
Canonical candidate: notion-release:2026-04-27-rollup-number-formatting
Source: https://www.notion.com/en-gb/releases/2026-04-27
Publisher: Notion; published 2026-04-27; accessed 2027-01-01.
Baseline: 7afca82ceafa5c47a930eded96d40134bb000c26
State: PARTIAL; slot: null; formal rounds and unique sources added: 0.

## Learn
Opened official release, read complete substantive text lines 76–83; release illustration at line 79 not visually inspected. Native rollups now offer currency/percent and decimal-place formatting without formula workarounds. The announcement does not establish whether displayed rounding changes stored numeric results, nor an accounting rounding policy.

## Distill
Synthetic counterexample: two service amounts of 100.49 each displayed at zero decimals appear as 100 each. Rounding each amount first gives 200, whereas rounding their exact sum 200.98 gives 201. A formatted rollup cannot by itself establish which settlement policy applies. This is arithmetic, not a claim about Notion's native calculation or rounding implementation. If only display is needed, prefer native formatting over extra formula fields; if contractual settlement requires per-item rounding, explicitly implement and verify that rule before aggregation. Do not add a duplicate database. Currency formatting does not prove currency conversion. Applies to numeric rollups, not arbitrary text or API formatting support.

## Compare
Read AUTO-116 relations-rollups-revisit, AUTO-138 relations-rollups-full-section-audit, AUTO-140 property-item-object-rollup, localized status rollup, custom-block rollup query boundary and weighted-average event. These address aggregation semantics, API incomplete/unsupported results, filter labels, SDK queryability and unequal batch weighting, not the distinction between display precision and settlement rounding. Latest tree filename screen found no rollup formatting/rounding/decimal event; source aliases and global semantic dedup remain unverified. No slot claimed.

## Offline arithmetic check
[{"cents":[10049,10049],"perItem":200,"afterSum":201},{"cents":[10000,10000],"perItem":200,"afterSum":200},{"cents":[10051,10051],"perItem":202,"afterSum":201}]
Synthetic integer-cent arithmetic only; no native Notion test.

## Next
Independent reviewer inspect release illustration, check source aliases and prior formula/rounding studies; verify display versus raw numeric behavior from authoritative documentation before claiming implementation behavior. No self-acceptance. Only GitHub research file; no Notion/TEST, deployment, permission, personal data, secrets or cost changes.
