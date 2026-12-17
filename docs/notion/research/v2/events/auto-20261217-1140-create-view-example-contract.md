# Create a view — generated example contract audit
Trace: AUTO-20261217-1140-CREATE-VIEW-EXAMPLE-CONTRACT
Canonical ID: notion-developers:reference:create-view
Source: https://developers.notion.com/reference/create-view
Publisher: Notion; accessed 2026-12-17; publication date not displayed; current API version 2026-12-01.
Baseline: 6699ca2faebe05b2ba08ce0bccb46fcbaeaef5a7
State: PARTIAL; slot: null; formal rounds added: 0.

## Evidence and distillation
Fresh official page read: lines 107–656 and 771–1218 of 1218; generated examples and endpoint contract. Lines 657–770, expanded child schemas and visual completeness not verified. Lines 910–918 specify exclusive destination selection and HTTP 400 for multiple or absent selectors. The generated cURL and Python examples (130–182, 189–231) include both database_id and view_id, plus both placement fields. The SDK example (110–122) selects one destination. This is direct evidence that generated examples are not necessarily valid request fixtures. Do not infer the exact server error code from generic response samples. Lines 939–945 also supersede historical latest-version statements (2026-03-11); this is a version correction, not a new source.

## Counterexample and boundary
A synthetic grant dashboard generator uses the official generated request as its golden positive test fixture. Its test expects the example to pass even though it contains two destinations. A correct local validator rejects it; the team might mistakenly weaken validation to satisfy the fixture. Derive positive fixtures from the normative contract instead, and preserve the generated example as a negative fixture. No extra database, field or permission change is needed. This is a documentation/test-oracle failure hypothesis, not an observed production defect. Existing selector-conflict knowledge is not new; the distinct candidate is the evidence-backed failure of example-derived positive test oracles. No claim about server handling of unrelated fields or live API behavior.

## Compare
Read full AUTO-112, 128, 129, 130, 151 at baseline. All cover destination exclusivity or configuration boundaries; AUTO-112/128 explicitly cover both IDs, AUTO-129 covers placement, AUTO-151 covers retry misclassification, AUTO-130 covers version drift. None explicitly audits the generated examples as invalid golden positive fixtures. Local distinction only; global semantic novelty pending. Same canonical source, no slot assignment, no new source count.

## Offline check
Executed selector-count predicate on five synthetic objects: [{"name":"database","expected":true,"actual":true},{"name":"widget","expected":true,"actual":true},{"name":"linked","expected":true,"actual":true},{"name":"generated","expected":false,"actual":false},{"name":"none","expected":false,"actual":false}]. This checks only the documented exclusive-selection condition, not full schema validity or live API behavior.

## Next
Independent reviewer should assess whether test-oracle distinction is sufficiently novel versus prior selector counterexamples; verify remaining original content and global dedup. Do not split further overlapping candidates. No Notion/TEST, deployment, permission, private data or cost changes.
