# Pagination — endpoint-specific collection envelope
Trace AUTO-20261213-1144; canonical notion-api:pagination; existing source, no new unique source.
Notion Docs, https://developers.notion.com/reference/pagination ; accessed 2026-12-13; publication date not displayed; example API version 2026-12-01.
Baseline 827ec0e031e33ef4da06f66e4a85bde24cc06f97. State PARTIAL; slot null.
Read all returned substantive lines 21–73 of 80: request and response tables, endpoint examples, curl and SDK code, large-source caveat. No substantive media visible in extracted text; visual completeness not independently verified. Linked endpoint pages excluded. Prior partial reading gap in visible code and response table addressed by fresh reading.
## Distillation
Line 43 distinguishes the collection field for template listing from standard list responses. A generic inventory reader that defaults absent results to [] can silently report zero templates even though templates contains entries. This is a response-envelope mismatch, not a cursor termination issue. Use the documented endpoint-specific collection field; distinguish valid empty collection from missing or malformed field. Do not add business database columns to compensate for transport parsing. This does not prove template availability, permission, or pagination completeness.
## Comparison
Read prior API pagination, list views and page property pagination records at pinned baseline. Prior API pagination item 5 already mentions special response formats, but its concrete counterexamples address short pages, filters, result cap, repeated cursor, view query continuation and relation truncation. New concrete silent-empty template inventory failure is locally distinct from those examples, not a new general pagination principle. Global semantic novelty pending; no formal credit.
## Offline tests
[
  {
    "k": "templates",
    "r": {
      "templates": [
        {
          "id": "a"
        }
      ],
      "has_more": false
    },
    "expected": {
      "status": "OK",
      "count": 1
    },
    "actual": {
      "status": "OK",
      "count": 1
    }
  },
  {
    "k": "templates",
    "r": {
      "results": [],
      "has_more": false
    },
    "expected": {
      "status": "UNKNOWN"
    },
    "actual": {
      "status": "UNKNOWN"
    }
  },
  {
    "k": "standard",
    "r": {
      "results": [],
      "has_more": false
    },
    "expected": {
      "status": "OK",
      "count": 0
    },
    "actual": {
      "status": "OK",
      "count": 0
    }
  },
  {
    "k": "standard",
    "r": {
      "templates": [],
      "has_more": false
    },
    "expected": {
      "status": "UNKNOWN"
    },
    "actual": {
      "status": "UNKNOWN"
    }
  }
]
4/4 pass for synthetic collection extraction only. No live API calls. No claim that this parser is a complete paginator.
Next: independently review template endpoint response schema and historical template research for overlap; certify only after full global dedup and independent acceptance. No Notion/TEST/production changes. Inputs {"docs/notion/research/v2/protocol.md":"e0b88a15523c0f4759d18882f8a74d7d5cb42932","docs/notion/research/notion-deep-study-auto-20261121-1739-api-pagination.md":"fd97e931c0d5ed3aa170b1240f0425a3c00e75f8","docs/notion/research/notion-deep-study-auto-20261122-1938-list-views-pagination.md":"6e0e9b20b5c474846cae5f66cf911b0c538345e2","docs/notion/research/notion-deep-study-auto-20261124-0238-page-property-pagination.md":"db1f457eeb4e86f0645be9169d6dbe370f73d643"}.
