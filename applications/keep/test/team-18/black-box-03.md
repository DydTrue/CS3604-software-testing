# Black-box test 03: Preserve the search query when returning to Notes

## Test method and design basis

Black-box state-transition test for composing the global Search field with sidebar navigation. A query remains visible while navigating to a label-filtered page, but selecting Notes unexpectedly discards it. The navigation control is specified to clear the label filter; neither requirement says that it should also erase the independently entered query.

## Requirement reference

- **REQ-3.2, Filter Notes through sidebar labels:** selecting a label filters active notes, and selecting Notes clears the label filter and restores the complete active list.
- **REQ-4.1, Search keywords and suggested filters:** Search filters active notes, while its baseline scenario explicitly clears Search before selecting Notes. This supports treating the query and selected navigation filter as separate state; the test does not claim the requirements name a particular persistence duration.

Interpretation: selecting Notes should remove the label filter while leaving the user's search input intact, unless the specification explicitly says otherwise. The current behavior is asymmetric: the query survives navigation to Reminders, then is silently cleared only when Notes is selected. This expectation should be confirmed with the course TA if strict requirement wording is required for acceptance.

## Difference from existing tests

`test/baseline/REQ-3.2.spec.ts` verifies that selecting Notes restores all notes after label filtering, but it does not begin with an active Search query. `test/baseline/REQ-4.1.spec.ts` clears Search manually before selecting Notes, so it does not cover whether the navigation action itself destroys the query.

## Preconditions and reproduction steps

Use the currently running Keep application URL; the historical replay used `http://127.0.0.1:3818/`. The workbench at port 4100 is not the Keep application itself.

1. Open Notes and enter `s` in Search (or enter a query with no matches such as `q7-no-match`).
2. Select **Reminders** in the sidebar. Confirm Search still contains the query.
3. Select **Notes** in the sidebar.
4. Inspect Search and the Notes list.

## Expected and actual behavior

Expected: selecting Notes clears the Reminders filter and shows the complete active Notes list while preserving the Search query; the list remains narrowed by that query until the user clears it.

Actual: the query remains in Search on the Reminders page, then selecting Notes clears the Search field and displays the unfiltered Notes list without an explicit clear action.

## Evidence

Manual replay on December 3, 2026, against `http://127.0.0.1:3818/`:

- Run A: enter `s`; select Reminders; Search remains `s`; select Notes; Search becomes empty.
- Run B: enter `q7-no-match`; select Reminders; Search remains `q7-no-match`; select Notes; Search becomes empty.
- In both runs, the selected navigation action changed from Reminders to Notes. Screenshots are included: [query retained on Reminders](evidence/03-search-query-reminders.png) and [query cleared on returning to Notes](evidence/03-search-query-return-notes.png).

The behavior was repeated with two different queries. No note content, label membership, or Trash data was changed. Search was left cleared on Notes after replay.

## Scope and interpretation note

This is a focused state-preservation candidate based on REQ-3.2's specified effect (clear the label filter) and REQ-4.1's separate Search interaction. If the course defines selecting Notes as a full reset of both navigation and Search state, this is intended behavior rather than a requirement violation; confirm that interpretation before counting it as a third fault-revealing case.
