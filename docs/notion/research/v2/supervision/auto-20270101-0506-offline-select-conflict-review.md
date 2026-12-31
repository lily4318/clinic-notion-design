# Independent review — offline select conflict
Date: 2027-01-01. Baseline: 7dbe1cf33c28696d107065998e5f0f16b3137fb1
Event: ../events/auto-20270101-0042-offline-select-conflict.md (blob 357c6be3d482e30a791d9cc53d3ea4b88522042f)
Canonical candidate: notion-help:use-pages-offline
Source: https://www.notion.com/help/use-pages-offline
Publisher: Notion Help; publication date not displayed.
Status: PARTIAL; slot: null; formal rounds +0.

Independent reading of current official extracted text: eligibility, download, database coverage, offline editing, synchronization, management, automatic downloads and FAQs. The source explicitly confirms competing offline select edits can result in only one saved update. It also limits automatic database download to the first 50 rows of the first view and manual downloads to the device. Images were not visually inspected; full media coverage is not established.

Review: original event's select-conflict conclusion is supported; no evidence for winner ordering, audit retention or atomic online writes. Additional synthetic counterexample: a reviewer downloads a database whose first view contains 50 closed requests, while a pending request is row 51. Offline absence cannot justify marking the review queue complete. Even a single designated reviewer cannot solve incomplete local coverage. A dedicated first view of actionable items reduces risk but does not guarantee completeness if more than 50 items exist; reconcile against online authoritative records before declaring completion. No native test. This is a distinct failure mechanism from competing writes, but global novelty is unverified.

Local comparison: event itself already mentions the 50-row constraint, so this is a derived application boundary, not a new source or validated slot. Latest tree filename scan found the original event and no matching independent review; semantic aliases across the corpus remain unverified. No self-validation. Next: inspect source images and compare historical offline coverage and queue-completeness counterexamples before independent slot acceptance. No changes outside GitHub research files.
