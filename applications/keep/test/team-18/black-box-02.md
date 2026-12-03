# Black-box test 02: Keep a long label inside its note card

## Test method and design basis

Black-box boundary/layout test for the maximum-width behavior of a user-label chip rendered on a note. REQ-3.1 accepts nonempty user-label names and does not specify a maximum length. A valid long name must remain associated with its note without painting over neighboring note content or controls.

## Requirement reference

- **REQ-3.1, Create user labels:** a nonempty label name can be created and appears in label management and the sidebar; no maximum name length is stated.
- **REQ-2.8, Assign labels to notes:** labels are visibly shown on notes and remain associated after reload.
- The note-grid visual references show labels as content within their note card. Overlap that obscures another note's content or actions is a layout defect; the exact wrapping style is not prescribed.

## Difference from existing tests

`test/baseline/REQ-3.1.spec.ts` checks creating, listing, and persisting a regular-length label. `test/baseline/REQ-2.8.spec.ts` checks assigning and filtering labels, but neither tests long label text or verifies that a label chip stays within its note card.

## Preconditions and reproduction steps

Use a fresh Keep workspace in grid view at a desktop width that shows at least two note columns. Create these two notes so they appear next to one another:

| Title | Content | Label |
| --- | --- | --- |
| `BB18 Long Label overlap target` | `Target note content` | `BB18` + `OVERFLOW` repeated 24 times (196 characters, no spaces) |
| `BB18 adjacent control note` | `Adjacent card control` | none |

1. Through **Edit Labels**, create the long label.
2. Create the target note, assign the long label through **Change labels**, and close the editor to save.
3. Create the adjacent control note without a label.
4. Inspect the grid where the two note cards share a row. Repeat after reloading.

## Expected and actual behavior

Expected: the label chip wraps or clips within the target note card; it does not cover the adjacent note's text or controls.

Actual: the unbroken label chip grows horizontally beyond its note card and paints across the neighboring note. In the reproduced layout, the target card was about 304 px wide, while its label chip measured about 1,499 px. With the target card at x=304–608 and the adjacent control card at x=620–925, the chip at y=616–636 intersected the adjacent card's lower area. The overlap remained after reload.

## Evidence

Manual replay on December 3, 2026, against `http://127.0.0.1:3818/`. A 196-character no-space label (`BB18` + `OVERFLOW` × 24) was assigned to the target note. Two existing notes were temporarily pinned to arrange the target and control cards next to one another; the target note and long label persisted after reload. The supplied screenshot showing the overlap is included at [long-label overflow](evidence/02-long-label-overflow.png). The measured card and chip bounds are recorded above. Step-by-step evidence is in [the replay log](evidence/manual-replay-2026-12-03-02.md).

The earlier spaced 71-character label wrapped inside its card and did not reproduce the overlap. The no-space boundary input was required to trigger this overflow.

## Scope note

The requirements do not set a maximum label length, but that absence alone does not establish that the 196-character unbroken input and the asserted containment behavior are within the course's accepted scope. The requirement also describes source-example label names with isolation suffixes. This case remains a candidate pending confirmation of that input scope and the layout oracle. It does not claim a particular truncation or wrapping design.
