# People property truncation — negative membership evidence
Trace: AUTO-20261228-1441-PEOPLE-NEGATIVE-MEMBERSHIP
Canonical candidate: notion-api:retrieve-a-page
Source: https://developers.notion.com/reference/retrieve-a-page
Publisher: Notion; accessed 2026-12-28; update date unknown; API version shown 2026-12-01.
Baseline: fb2d4569acd23590c771c025941dee7e1a68614e
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official original, returned lines 0–665, including examples, error shapes, limits table and query parameters. Key evidence 575–583: relation has explicit continuation indication, people can omit references beyond 25; full property requires dedicated endpoint and all pages. Visual rendering and expanded response alternatives not independently checked; no complete reading claim.

## Distill
Candidate refinement: negative membership is not established by a truncated People array, whereas an observed ID establishes presence in that response (not authorization or current membership). A generic parser that treats missing has_more as false may issue a duplicate assignment reminder for the 26th reviewer even though already assigned. Use a three-valued result PRESENT/ABSENT/UNKNOWN; only allow ABSENT when completeness independently established. No extra business database or fields needed; keep status in existing read procedure. This is a hypothetical workflow, not a live defect. Even a complete read is not a transactional snapshot or proof of permissions.

## Compare
Read full AUTO-110 (property endpoint pagination, errors), AUTO-162 (explicit People omission causing false unassigned judgment), manual-20261211-property-object-verification-capability (operation-dependent capability). AUTO-162 substantially overlaps the underlying counterexample; do not claim new semantic knowledge for omitted People. Candidate incremental refinement is asymmetric evidence and explicit three-valued decision gate, with duplicate reminder consequence. May be redundant globally; retain only as a partial test of prior candidate, no new source or slot claim. Latest tree filename check for related events and target performed; global canonical/slot inventory not complete; no slot assigned.

## Offline synthetic test
[
  {
    "count": 25,
    "target": 25,
    "complete": false,
    "expected": "UNKNOWN",
    "actual": "UNKNOWN"
  },
  {
    "count": 2,
    "target": 2,
    "complete": false,
    "expected": "PRESENT",
    "actual": "PRESENT"
  },
  {
    "count": 2,
    "target": 3,
    "complete": true,
    "expected": "ABSENT",
    "actual": "ABSENT"
  },
  {
    "count": 0,
    "target": 3,
    "complete": false,
    "expected": "UNKNOWN",
    "actual": "UNKNOWN"
  }
]
4/4 expected results. Model only, no native API test.

## Next
Independent review whether decision gate adds anything beyond AUTO-162; if redundant, retain as test evidence only and switch source. Verify expanded original response and dedicated property endpoint before any completeness claim. No formal/TEST, deployment, permission, personal data or cost changes.
