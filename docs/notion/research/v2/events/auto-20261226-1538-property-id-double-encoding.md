# Property ID double encoding — transport boundary
Trace: AUTO-20261226-1538-PROPERTY-ID-DOUBLE-ENCODING
Canonical ID: https://developers.notion.com/reference/retrieve-a-page-property
Publisher: Notion Developers; accessed 2026-12-26; update date not displayed; API version shown 2026-12-01.
Baseline: 2eba4045452c107122af9c09a63af677b3956b41
State: PARTIAL; slot: null; formal rounds added: 0.

## Learn
Opened official endpoint, returned lines 110–735 (examples, errors, prose, parameters, response variants). L583 explicitly requires using encoded IDs as returned. Historical changelog https://developers.notion.com/guides/resources/historical-changelog corroborates with DoS%5C example (search excerpt only). Expanded response variants and visual completeness not verified; no full reading credit.

## Distill
For direct REST path construction, preserve API-returned encoded property IDs; applying encodeURIComponent again changes percent escapes. Counterexample: a grant quota reader follows a correct schema ID but a generic URL helper encodes it again, potentially querying a different identifier. Do not treat resulting failure as zero quota. Use existing schema ID and a single transport encoding boundary, not another database or mapping field. This is a local string-level inference, not evidence of a specific server status or SDK behavior; SDK and URL builders may have different contracts. Do not blindly decode or normalize arbitrary IDs.

## Compare
Read AUTO-110 (already requires returned encoded ID), AUTO-126 (missing encoding counterexample), AUTO-140 (stable property ID and response shapes). The general rule is not new; candidate difference is over-encoding rather than missing encoding, demonstrated below. Global semantic novelty unverified; no new unique source or slot claimed.

## Offline evidence
Executed JS encodeURIComponent/decodeURIComponent on four synthetic IDs:
[
  {
    "id": "DoS%5C",
    "unchanged": "DoS%5C",
    "doubleEncoded": "DoS%255C",
    "roundTrip": "DoS\\",
    "doubleRoundTrip": "DoS%5C"
  },
  {
    "id": "a%2Fb",
    "unchanged": "a%2Fb",
    "doubleEncoded": "a%252Fb",
    "roundTrip": "a/b",
    "doubleRoundTrip": "a%2Fb"
  },
  {
    "id": "title",
    "unchanged": "title",
    "doubleEncoded": "title",
    "roundTrip": "title",
    "doubleRoundTrip": "title"
  },
  {
    "id": "x%252F",
    "unchanged": "x%252F",
    "doubleEncoded": "x%25252F",
    "roundTrip": "x%2F",
    "doubleRoundTrip": "x%252F"
  }
]
The three percent-containing inputs change on re-encoding, title does not. A single decode of the double-encoded value yields the encoded string rather than the original decoded value. No network request or native test.

## Next
Independent reviewer should check overlap with existing encoded-ID rule and reject if merely an equivalent counterexample; verify SDK path construction separately if needed. No Notion, TEST, deployment, permissions, personal data or costs changed.
