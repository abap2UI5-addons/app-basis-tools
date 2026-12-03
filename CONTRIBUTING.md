# Contributing

The system cockpit: admin tools of SAP GUI in the browser - tables, the table
transfer, the mass transport, the application log, transports of copies,
jobs, change documents, number ranges, locks, business documents, the
interface monitor (tRFC/qRFC, IDocs, short dumps) and the approval inbox.

## Before you open a pull request

Run what CI runs:

```sh
npm ci
npm run check
```

`npm run check` runs the static gates the workflows run on a pull request;
`npm test` is an alias for it. CI also runs the ABAP Unit tests on the
transpiled runtime — run them with `npm run unit` (it clones abap2UI5 and
ui-toolkit into `.unit/` on the first run).

## What the gates are

| Gate | What it proves |
| --- | --- |
| `npm run lint` | abaplint: syntax and style, resolved against the abap2UI5 core and the sibling addons |
| `npm run check:cloud` | `src/` compiles under ABAP Cloud restrictions (released APIs only) |
| `npm run check:702` | a copy of `src/` downported in `build/702` - the branch `702` - compiles on NetWeaver 7.02 |
| `npm run check:abap2ui5` | [abap2UI5-linter](https://github.com/abap2UI5/linter): the app class and the view it builds, judged together — controls, members, bindings, the UI5 version floor, and a headless render of every view |
| `npm run rename` | the namespace rename still applies cleanly |
| `npm run unit` | the ABAP Unit tests of the `src/` classes pass on the transpiled runtime (not part of `npm run check`) |

The abap2UI5-linter keeps a baseline in `abap2ui5lint-baseline.json`. Findings
recorded there are counted and never listed; a **new** finding fails the gate,
and an entry whose finding is gone is stale and fails too. So the file only ever
shrinks — fix something, then refresh it with:

```sh
npx abap2ui5lint --update-baseline
```

## Screenshots

The pictures of the README (`docs/img/*.png`) are not taken on a system: they
are rendered headless with demo data. `npm run screenshots`
(`scripts/screenshots.mjs`) serves the transpiled runtime `npm run unit`
builds in `.unit/` with abap2UI5's own Node server, opens every tool in
Chromium (playwright) behind the real abap2UI5 frontend - UI5 from the
OpenUI5 CDN the page names - and saves the page. The SAP data the tools would
read through ui-toolkit's `z2ui5_cl_utk_util_context` comes from
`scripts/screenshots-data.mjs` instead: made-up rows (`Z_DEMO_*`, `DEMOUSER`),
and three demo tables for the table tools. Nothing under `src/` knows about
it.

Regenerate them when a view changes, and look at each picture before you
commit it:

```sh
npm run unit                  # once, and again after a change in src/
npm run screenshots           # all of them
npm run screenshots -- job    # one
```

`SCREENSHOT_WIDTH=360 SCREENSHOT_DIR=build/phone npm run screenshots` renders
the same pages as a phone shows them, into a folder that is not committed -
look at a list there too when its columns changed: what does not fit pops in
under the row (`minScreenWidth` / `demandPopin` of the column).

`UI5_SRC=https://sdk.openui5.org/1.71.80/resources/sap-ui-core.js` renders
with the oldest release the tools support - look there when a control or a
layout changed.

The clock of the run is fixed (`NOW` in the data file), so an image changes
only where its view or its demo data did. A new tool gets an entry in `TOOLS`
of the script, a stub for each util method it reads with, and its picture in
its README section. Without a browser of the installed playwright:
`npx playwright install chromium`.

## Conventions

English for code, comments, commit messages and pull requests. Commit subjects
are written in the imperative and describe the outcome, not the mechanics. One
topic per pull request. The wider rules the whole ecosystem follows live in
[abap2UI5's CONVENTIONS.md](https://github.com/abap2UI5/abap2UI5/blob/main/.github/shared/CONVENTIONS.md).

## Views

Views are built with `z2ui5_cl_ui5_view_builder`, the generic builder in the
core's `src/02` — five verbs (`ele`, `tag`, `a`, `end`, `stringify`) that
translate a UI5 XML view one to one. Two things to know before editing a chain:

- `a( )` applies to the element the chain is pointing at, so give a control its
  attributes immediately after the `ele( )` or `tag( )` that opened it;
- an ABAP boolean goes into `b =`, never `v =`. Through `v =` an `abap_false`
  renders as an empty string, which UI5 reads as true.

The frozen `z2ui5_cl_xml_view` is gone from this repository. Do not reintroduce
it: it lives in abap2UI5-ext (the core's `src/99` until 1.151.0), outside the
released API, and the view gate can read nothing that is built with it.
