# Current Patients: Division of Internal Medicine and Division of Pediatrics

A single-page ward list for the team, organised in two divisions: the **Division of Internal Medicine** (Ward 3 and Ward 4, beds 1-24) and the **Division of Pediatrics**, under which **Neonatology** sits. It holds the current notes for each, with search, bed navigation, highlighted working diagnoses, and a **Learn BedSide** review for the neonate that compares the plan with the national protocols.

It is a static website: plain HTML, CSS and JavaScript, no build step, no server, no database. Open `index.html` in a browser.

> **Patient privacy.** The page contains real patient notes. Keep it off public sites and public links. Remove names and identifiers before sharing outside the team.

---

## 1. Folder layout

```
Current-IM-Patients-main/
  index.html                  The page: styles, all patient notes, tab and search script
  README.md                   This file
  bedside/
    bedside.css               Look of the Learn BedSide button and panel
    bedside.js                Engine: adds the button, builds the panel from a review
    sources.js                List of reference documents (names, files, page offsets)
    data/
      neo-1.js                Learn BedSide review for Neonatology, Bed 1
      neo-2.js                Learn BedSide review for Neonatology, Bed 2
      neo-3.js                Learn BedSide review for Neonatology, Bed 3
      neo-4.js                Learn BedSide review for Neonatology, Bed 4
      neo-5.js                Learn BedSide review for Neonatology, Bed 5
      neo-6.js                Learn BedSide review for Neonatology, Bed 6
      neo-7.js                Learn BedSide review for Neonatology, Bed 7
      neo-8.js              Learn BedSide review for Neonatology, Bed 8
      neo-9.js              Learn BedSide review for Neonatology, Bed 9
      neo-10.js             Learn BedSide review for Neonatology, Bed 10
      neo-11.js             Learn BedSide review for Neonatology, Bed 11
      neo-12.js             Learn BedSide review for Neonatology, Bed 12
      neo-13.js             Learn BedSide review for Neonatology, Bed 13
  docs/
    README.md                 What each reference document is
    Rwanda_National_Neonatal_Care_Protocol_2020.txt
    Rwanda_Basic_Paediatric_ETAT_Protocol_June_2022.pdf
```

## 2. What the page does

- **Home page:** opening `index.html` shows a home screen with one card per division, its wards or units with live bed counts (and how many are discharged), and a privacy reminder. Pick a ward or unit to open it; the **← Home** link at the top of every ward view (or the address `#home`) returns to it. Counts are calculated from the notes, so they update when you add or remove a bed.
- **Two levels of tabs:** the top row has the two divisions (Division of Internal Medicine, Division of Pediatrics). Under Internal Medicine are Ward 3 and Ward 4; under Pediatrics is Neonatology. Switching division returns to the last ward or unit you had open in it. The address `#ward3`, `#ward4` or `#wardneo` opens a ward directly (and selects its division).
- **Search** filters the beds of the tab you are on (bed title and note text) and rebuilds the bed number strip.
- **Bed strip** (round buttons under the tabs) scrolls to that bed.
- **Highlighting:** text wrapped in `<mark>...</mark>` in a note shows as a yellow highlight (working diagnoses, differentials, active problems).
- **Tags:** a small label next to the bed title, for example `DISCHARGED`, `GOOD CASE`, `NEONATE - DOL 11`.
- **Light and dark mode** follow the device setting. Colours are CSS variables at the top of `index.html` and `bedside/bedside.css`.
- **Learn BedSide:** any bed that has a review shows a button. It opens a panel with five tabs (below).

## 3. Learn BedSide

The button appears on a bed only when two things are true: the bed's `<section>` has a `data-bedside="KEY"` attribute, and a review named `KEY` exists in `bedside/data/`. Currently `neo-1` to `neo-13` (Neonatology, Beds 1 to 13, every neonate on the list).

### The panel tabs

| Tab | What it shows |
|---|---|
| Overview | Case summary, a yellow "Confirm these first" box (unclear or conflicting data), key numbers (per-kg doses, volumes, labs), teaching points |
| Problems | One expandable card per problem: why it matters, differentials with for and against, what to check, citations |
| Plan vs protocol | One card per topic with Protocol, Current plan, Suggestion, a verdict chip and citations |
| Next steps | Checklists: Today, This week, Before discharge |
| Sources | The reference documents and links to open them |

### Verdict chips (Plan vs protocol)

- **Aligned:** the plan matches the protocol.
- **Check:** needs confirming or a small change.
- **Gap:** differs from the protocol.
- **Outside protocol:** the protocols supplied do not cover it (for example meropenem and vancomycin). These are never presented as protocol-checked.

### Citations

Every protocol statement carries a citation chip such as `NNCP 2020: Appendix 4 (p.90)`. Page numbers are the **printed** page numbers of the document. ETAT chips open the PDF at that page (printed page + 8 = PDF page, set by `pageOffset` in `sources.js`). The NNCP is stored as text, so its chips open the file. A dashed chip, `General practice`, marks reasoning that is not in the supplied protocols and must be verified by the team.

## 4. Daily workflow

1. Edit the patient's note in `index.html` (find the bed by its `id`, for example `wneo-bed1`, `w3-bed7`, `w4-bed12`).
2. If the patient has a Learn BedSide review and the clinical picture changed (new labs, new drugs, new problem), update `bedside/data/<key>.js` (section 6). Change `basedOn` and `reviewed` so readers know how current it is.
3. Open `index.html` and check the tab, search and (if edited) the panel.

## 5. Adding a patient

### An IM patient
Copy an existing section inside `<div id="ward3">` or `<div id="ward4">` and edit it:

```html
<section id="w3-bed7" data-bed="7">
  <h2>Bed 7 <span class="tag">OPTIONAL TAG</span></h2>
  <div class="n">Note text here. Wrap diagnoses in <mark>...</mark>.</div>
</section>
```
Rules: keep `id` unique (`w3-bedN`, `w4-bedN`), keep `data-bed` equal to the bed number (it labels the bed strip), and escape `&` as `&amp;`, `<` as `&lt;` and `>` as `&gt;` inside the note.

### A neonate
Add another `<section id="wneo-bed2" data-bed="2">` inside `<div id="wardneo">` in the same way.

### Another ward or unit
1. Add a button with `data-w="KEY"` and `id="tKEY"` in the sub-tab row of its division: `<div id="subim">` for Internal Medicine, `<div id="subped">` for Pediatrics (for example a general pediatrics ward goes next to Neonatology).
2. Add `<div id="wardKEY" class="ward"> ... </div>` before `<div id="empty">`.
3. In the script at the bottom of `index.html`, add `'KEY'` to the list in `show()` (`['3','4','neo']`), to `fromHash()`, and to `divOf()` if it belongs to Pediatrics (`divOf` returns `'ped'` for Neonatology and `'im'` otherwise).

### Another division
Add a button in `<div class="divs">` with `data-d="KEY"` and `id="dKEY"`, a sub-tab row `<div class="tabs" id="subKEY">`, and add `'KEY'` to the division lists in `show()` and `lastW`.

### Discharging or removing a patient
Add `<span class="tag">DISCHARGED</span>` after the bed title (as in the IM wards), or delete the section. If the bed has a review, delete its `data-bedside` attribute or its data file.

## 6. Adding or updating a Learn BedSide review

1. **Attach it to the bed:** add `data-bedside="neo-2"` to the section.
2. **Create `bedside/data/neo-2.js`**, copying `neo-1.js`. The file must begin with `window.BEDSIDE = window.BEDSIDE || {};` and assign `window.BEDSIDE["neo-2"] = { ... }`.
3. **Load it:** add `<script src="bedside/data/neo-2.js"></script>` in `index.html` next to the existing `neo-1.js` line (before `bedside/bedside.js`).

### Review fields

| Field | Meaning |
|---|---|
| `title`, `basedOn`, `reviewed` | Panel heading, which note it came from, the review date |
| `summary` | One paragraph: the case and the main findings |
| `confirm[]` | `{q, why}` data the team should confirm first |
| `numbers[]` | `{label, value, note}` key numbers, per-kg calculations |
| `problems[]` | `{name, status, why, ddx[], check[], refs[]}`; `status` is `active`, `watch` or `resolved`; `ddx` items are `{dx, for, against}` |
| `compare[]` | `{topic, verdict, protocol, current, suggest, refs[]}`; `verdict` is `aligned`, `check`, `gap` or `outside` |
| `actions` | `{today[], week[], discharge[]}` of `{t, refs[]}` |
| `teaching[]` | Short teaching points |

Text supports `**bold**`; everything else is plain text (it is escaped, so you cannot break the page with symbols). Citations are `{d: "NNCP" | "ETAT" | "GEN", t: "section", p: "page"}`. Use `GEN` for anything not in the protocols.

### Writing a good review (the method used for `neo-1`)
1. Read the note and list the problems, the labs and the plan. Note anything missing or contradictory and put it in `confirm`.
2. For each problem, find the protocol section and read it. Quote the protocol's own numbers; do not paraphrase from memory.
3. Do the per-kg arithmetic (mg/kg, mL/kg/day) and show it in `numbers`.
4. Mark a drug or practice as `outside` if the protocols do not cover it. Do not invent a protocol reference.
5. Check every page number against the document before saving.

## 7. Updating a protocol

1. Put the new file in `docs/` (letters, digits, spaces, `.`, `_` and `-` only in the file name).
2. Edit the entry in `bedside/sources.js` (`name`, `file`). For a PDF, check that `pageOffset` is still right: open the PDF, find a page whose printed number is known, and compute `PDF page - printed page`.
3. Re-read each review's citations against the new edition (page numbers and doses can change) and update `reviewed`.

## 8. Testing checklist

Open `index.html` and confirm:
- the two division tabs switch, and each shows its own ward or unit tabs (Ward 3 and Ward 4; Neonatology), and `#wardneo` in the address opens Neonatology;
- searching for a drug (for example `meropenem`) filters beds and clearing it restores them;
- on Neonatology, **Learn BedSide** opens the panel; all five tabs show content; the `x`, the Esc key and a click outside close it;
- ETAT citation chips open the PDF at the right page;
- the browser console has no errors;
- the layout works at phone width, and in dark mode.

## 9. Known limits

- Reviews are written by hand from the note at one moment; they do not update themselves when a note changes.
- They are decision support for the clinical team. They do not replace the examination of the patient, senior judgement or the pharmacist.
- Drugs not in the supplied protocols (for example meropenem, vancomycin) are flagged, not dosed.
- No data leaves the page: there are no network calls, no analytics and no storage.

## 10. Change log

- **2026-12-11 (Home page)** Added a clean home page: hero, bed statistics, one card per division with ward/unit buttons and live bed counts, and a privacy note. Ward views now sit behind it with a **← Home** link. `#home` (or no address) opens the home page; `#ward3`, `#ward4` and `#wardneo` still open wards directly. To add a ward or unit to the home page, add a `.unit` button with `data-go="KEY"` and a `data-count="KEY"` label inside its division card, and add `'KEY'` to the list in `counts()`.
- **2026-12-11 (Divisions)** Reorganised the page into the Division of Internal Medicine (Ward 3, Ward 4) and the Division of Pediatrics (Neonatology nested under it). New top-level division tabs with ward tabs beneath; page title, header and search hint updated. Patient notes, Learn BedSide reviews, search, bed strip and the `#ward3`/`#ward4`/`#wardneo` addresses are unchanged.
- **2026-12-11 (Beds 8-13)** Connected the Learn BedSide reviews for Neonatology Beds 8, 9, 10, 11, 12 and 13 (`bedside/data/neo-8.js` to `neo-13.js`, each reviewed against NNCP 2020 and ETAT 2022). Added `data-bedside="neo-N"` to `wneo-bed8` to `wneo-bed13` and their script lines in `index.html`. Patient notes were not changed. Every neonatology bed now has a review. Beds 7 and 12 are tagged DISCHARGED but keep their reviews; remove the `data-bedside` attribute if they should not show.
- **2026-12-11 (Beds 3, 5, 6, 7)** Connected the Learn BedSide reviews for Neonatology Beds 3, 5, 6 and 7 (`bedside/data/neo-3.js`, `neo-5.js`, `neo-6.js`, `neo-7.js`, each reviewed against NNCP 2020 and ETAT 2022). Added `data-bedside="neo-3"`, `"neo-5"`, `"neo-6"` and `"neo-7"` to `wneo-bed3`, `wneo-bed5`, `wneo-bed6` and `wneo-bed7`, and their script lines in `index.html`. Patient notes were not changed. Bed 7 is tagged DISCHARGED but keeps its review; remove `data-bedside="neo-7"` if it should not show.
- **2026-12-11 (Bed 4)** Added the Learn BedSide review for Neonatology Bed 4 (`bedside/data/neo-4.js`, reviewed against NNCP 2020 and ETAT 2022). Added `data-bedside="neo-4"` to `wneo-bed4` and its script line in `index.html`.
- **2026-12-11 (Bed 2)** Added the Learn BedSide review for Neonatology Bed 2 (`bedside/data/neo-2.js`, reviewed against NNCP 2020 and ETAT 2022). Added `data-bedside="neo-2"` to `wneo-bed2` and its script line in `index.html`.
- **2026-12-11 (later)** Neonatology tab: added Beds 2-13 (12 more neonates, with names and IDs, two marked discharged) with the notes exactly as written. Only dated weights and dated lab lists are shown as tables. Added a "Check" card listing entries to confirm against the source notes (delete the `wneo-checks` section if not wanted). Bed 1 heading now shows its name and ID. Only Bed 1 has a Learn BedSide review.
- **2026-12-11** Added the Neonatology tab and the Learn BedSide panel (Neonatology, Bed 1, reviewed against NNCP 2020 and ETAT 2022). Added `docs/`, `bedside/` and this README. Page title and header now cover IM and Neonatology.
- Earlier: IM Ward 3 and Ward 4 notes, search, bed strip, dark mode.
