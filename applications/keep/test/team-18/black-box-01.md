# Black-box test 01: Preserve source text while highlighting Unicode-adjacent matches

## Test method and design basis

Black-box input-partition/boundary test for search-result highlighting. Use a non-ASCII character whose lowercase mapping can expand before a literal ASCII match, then check that highlighting preserves the source string. Both input rows target the same REQ-4.1 rendering path and are treated as one defect.

## Requirement reference

REQ-4.1, “Search keywords and suggested filters”: active notes matching a keyword in their title or content are shown, and each matching fragment is represented by a `Highlight {keyword}` region that displays only the matched text. The expected display must retain the original surrounding content; replacing or duplicating source characters is not a faithful highlight. The query is a literal ASCII character present in the saved body, so this test does not assert that `İ` should match `i`, and does not depend on an undocumented Unicode equivalence rule.

## Difference from existing tests

`test/baseline/REQ-4.1.spec.ts` tests ASCII `st` matches in a title and body and checks that the highlight region contains `st`. It does not test source-text preservation when a Unicode character precedes the ASCII match. The two rows below add an interior match and an end-of-string match to the same scenario family.

## Preconditions and reproduction steps

Use the currently running Keep application URL; the historical replay used `http://127.0.0.1:3818/`. Use fresh unique titles without the query character. The workbench at port 4100 is not the Keep application itself.

| Variant | Title | Body | Query | Expected visible body |
| --- | --- | --- | --- | --- |
| A | `BB18-001` | `İstanbul` | `s` | `İstanbul`, with only the body’s literal `s` highlighted |
| B | `BB18-002` | `AİB` | `B` | `AİB`, with only the final `B` highlighted |

For each row:

1. In Notes, create the specified note through **Take a note** and close the editor to save it.
2. Enter the row’s query in **Search**.
3. Inspect the matching note’s body and its `Highlight {query}` region.
4. Compare the rendered body to the saved body, including all characters before and after the highlight.

## Expected and actual behavior

Expected: each note is returned because the literal query occurs in its body. The highlight contains only the literal matching character, and the text before and after it concatenates to the unchanged saved body.

Actual, variant A: the accessibility output splits the displayed body into `İs`, a `Highlight s` region containing `s`, and `anbul`; concatenation yields `İssanbul`, while the saved body is `İstanbul`.

Actual, variant B: the displayed body is `AİB` followed by a `Highlight B` region containing another `B`, yielding `AİBB` instead of the saved `AİB`.

These are two manifestations of one search-highlighting defect. The observations establish corruption of the rendered result text; they do not establish that the persisted note data changed.

## Evidence

Manual replay on December 3, 2026, against `http://127.0.0.1:3818/` reproduced both variants. Variant A's accessibility tree reported `İs` + `Highlight s` + `anbul`; variant B's tree reported `AİB` + `Highlight B` containing `B`. Screenshots are included in `evidence/`: [Variant A — İstanbul / s](evidence/01-unicode-istanbul-search-s.png) and [Variant B — AİB / B](evidence/01-unicode-aib-search-b.png). The original note was restored to `İstanbul` after the variant B replay.

Evidence directory intended for the screenshots: `evidence/`.

## Requirement-scope review

This case remains a candidate. The requirements explicitly specify search and highlighting, but do not explicitly establish the accepted Unicode input partition used here. The absence of a prohibition alone does not establish requirement compliance. Confirm the accepted content scope before counting this as a valid course test; changing the testing method from white-box to black-box does not resolve that scope question.
