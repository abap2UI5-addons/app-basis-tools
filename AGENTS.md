# AGENTS.md

Single source of truth for agents working on **app-table-cockpit**.

Display, maintain, export and import the content of database tables in the
browser. The successor of table-maintenance, se16n and table-content-loader
(2026-11), which stay as they are: every object here has a name of its own,
so both install side by side.

## What this repository is

A **source** repository in the abap2UI5 ecosystem: humans and agents edit here,
and CI gates every change. It is installed with abapGit and depends on the
[abap2UI5](https://github.com/abap2UI5/abap2UI5) core at runtime.

## Layout

| Path | Contents |
| --- | --- |
| `src/01/` | The apps (`z2ui5_cl_asc_app_*`): the start page (`_start`), the selection (`_select`, also the entry of the maintenance in its maintain mode, and `get_where( )`, the WHERE clause of a filter on the fields of a table only), the result list of the display (`_display`), the maintenance (`_maint`) and the view cluster (`_cluster`); the row popup `z2ui5_cl_asc_pop_edit` and the embedding interface `z2ui5_if_asc_embed` |
| `src/02/` | Export and import: `z2ui5_cl_asc_file` (a table as an XLSX, CSV or JSON file and back) and `z2ui5_cl_asc_file_xlsx`, the wrapper of the XLSX class |

The maintenance with a selection (`mt_filter`, `mv_where`) reads, saves and
deletes the rows of that selection only: `get_data( )` and the optimistic
check (`check_db_unchanged( )`) read with `mv_where`, `check_new_keys_free( )`
refuses a row added whose key is in the database outside the selection, and
after a save the rows are read again. Keep every new read of the table on
`mv_where`, or a save compares the selection with the whole table.

## standard is 7.02 code, `cloud` is built from it

`standard` is written in the syntax of NetWeaver 7.02 - generated with abaplint
(2026-11-29: the former `standard` downported once) - so one branch serves
every release from 7.02 on. `abaplint.jsonc` lints it as v702: code in newer
syntax fails there; `npm run downport` turns it into 7.02 (`abaplint --fix
abaplint.jsonc`). Write 7.02 or downport before committing. The generated
branch `702` is no more.

ABAP Cloud takes ABAP SQL in strict mode only. `.github/scripts/build-cloud.mjs`
(the same file as in ui-kit) writes the branch `cloud` from `standard`: the
`@` of the host variables (the quick fix of `sql_escape_host_variables`,
`.github/abaplint/cloud_fix.jsonc`) and `UP TO n ROWS` behind `INTO` -
nothing else differs - and lints the result with
`.github/abaplint/abap_cloud.jsonc`. A SELECT form the script does not know
fails `npm run check:cloud`: teach the script, do not edit `cloud`.
`ci-cloud` publishes it on every push to `standard`, one commit on top of its
source with a `Source-Commit` trailer. Never commit to `cloud` by hand.

The abap2UI5-linter rules `boolc-instead-of-xsdbool` and `lifecycle-is-initial`
are off (`abap2ui5lint.jsonc`): 7.02 has no `xsdbool( )` and no predicative
method call, so `boolc( )` and `IF client->check_on_init( ) IS NOT INITIAL` are
what the downport writes.

Names the 702 downport trips over - learned here: a variable named `format`
or `export` (the downport writes `format = ...`, read as the FORMAT
statement), a parameter named `table` or `where`, and `BYPASSING BUFFER`
behind `ORDER BY` (keep it right after `FROM`).

`z2ui5_if_asc_embed~mo_parent_view` is the embedding contract: a view cluster hands
over **the element this app renders into**, normally the `sap.m.Page`. It used
to be the whole view, which the app then searched for a `Page` by name; the
generic view builder has no such lookup.

## Utilities: from ui-kit

This repository vendors no utilities of its own. It calls the abap-util
classes ui-kit carries for the addons built on it: `z2ui5_cl_uik_util_context`
(DDIC/RTTI reads, conversion exits, messages, URL parameters, CSV, JSON),
`z2ui5_cl_uik_util_xlsx` (the .xlsx writer and reader behind
`z2ui5_cl_asc_file_xlsx`) and `z2ui5_cx_uik_util_error`; JSON goes through
ui-kit's ajson copy.

1. **Nothing of abap2UI5-ext.** `z2ui5_cl_util*` and `z2ui5_cx_util_error`
   left the core with its `src/99/01` for abap2UI5-ext.
2. **A utility this repository needs and ui-kit has not** is added to ui-kit's
   copy (from the abap-util master, with its helpers), not here - ui-kit's
   AGENTS.md, "Utility Access".

## Dependencies

- [abap2UI5](https://github.com/abap2UI5/abap2UI5) — the framework, **pinned
  to a release tag** (the `"branch"` key of the core dependency, abap2UI5
  CONVENTIONS §9): users install a release next to this addon, so the checks
  run against that release and not against the framework's `main`. The two
  abaplint configs carry the pin (the downported `<tag>-702` form in
  `abaplint.jsonc`, `.github/abaplint/abap_cloud.jsonc`; the namespace rename
  clones the core at the pin of `abaplint.jsonc`); read and move it only with
  `scripts/core-pin.mjs` (`get` fails when they disagree). `bump-deps.yaml`
  moves it monthly to the newest release, in its one pull request
  (`bump-core.yaml` does it alone, by hand), and the scheduled run of `ci`
  lints once against the core's `main` as the canary (`core-pin.mjs set
  main`, never committed)
- [ui-kit](https://github.com/abap2UI5-addons/ui-kit) — the select-options
  (`z2ui5_cl_uik_var_filter`), the layouts (`z2ui5_cl_uik_layo_*`) and the
  popups (value help, search help, transport request, file upload)

ui-kit is pinned: `.github/deps.json` names its commit, and CI (the shared CI
template of abap2UI5-addons, reusable workflows in
[rap-ext](https://github.com/abap2UI5-addons/rap-ext/blob/main/.github/ci/README.md))
resolves it there - in every abaplint config, in the rename and in
`npm run unit`. `bump-deps` moves the pin monthly, in its one pull request;
the weekly run of `ci` checks its `standard` tip, so an upstream rename is still
noticed while no pull request is open. A local `npm run check` clones its
`standard`; `RENAME_DEPS_FROM=<dir>` takes a local checkout for the rename.
ui-kit's `standard` is 7.02 code, so `abaplint.jsonc` reads it as well; the
ABAP Cloud config reads its branch `cloud` (folder `/ui-kit-cloud`), which
ui-kit builds from `standard`.

CI: `ci` (abaplint 7.02, the abap2UI5-linter, the rename check, the unit
tests and `npm run check:cloud` - one job each; `check:cloud` is the ABAP
Cloud gate of a pull request: `.github/scripts/build-cloud.mjs --check` builds
the branch `cloud` from a scratch copy of `src/` in `build/cloud` and lints
it with `.github/abaplint/abap_cloud.jsonc`, `src/` itself is never
rewritten), `ci-cloud` (writes and lints the branch `cloud`, above),
`build-rename`, `deploy-pages`, `bump-deps` - each a call of the template -
and `bump-core` (the core release pin, above).

## Build and verify

```sh
npm ci
npm run check
```

`npm run check` runs exactly what CI runs. See [CONTRIBUTING.md](CONTRIBUTING.md)
for what each gate proves and how the abap2UI5-linter baseline works.

## Views

Views are built with **`z2ui5_cl_ui5_view_builder`**, the core's generic builder
in `src/02`: `ele` (add a child and descend), `tag` (add a child and stay), `a`
(set an attribute on the element the chain points at), `end` (ascend),
`stringify` (render from the root).

Three rules that are easy to get wrong:

1. **`a( )` targets the last child** once a node has children, so a control's
   attributes belong immediately after the `ele( )`/`tag( )` that opened it.
2. **An ABAP boolean goes into `b =`.** Through `v =` an `abap_false` renders as
   an empty string, and UI5 reads an empty string as true.
3. **The root declares its own namespaces.** The frozen builder collected them
   and wrote the `xmlns` attributes itself; this one does not, and a prefix that
   is used but not declared makes the whole view fail to parse — a blank screen,
   not a bad layout. An aggregation tag takes the namespace of *its own control*:
   under `<form:SimpleForm>` it is `<form:content>`, never `<content>`.

The frozen `z2ui5_cl_xml_view` is gone from here and must not come back. It sits
in abap2UI5-ext (the core's `src/99` until 1.151.0), outside the released API,
and the view gate can read nothing built with it.

## Conventions

- ABAP object names are `z2ui5_<type>_asc_*`: an app has `_app_` in its name
  (`z2ui5_cl_asc_app_maint`), a popup `_pop_` (`z2ui5_cl_asc_pop_edit`), a
  vendored copy `_util_` like its original (`zabaputil_cl_util_*`), ajson
  `_ajs`. 25 characters at most (the namespace rename adds up to five).
  No check enforces the prefix: `allowed_object_naming` in `abaplint.jsonc` only
  checks length and characters, and `npm run rename` only proves
  that every `z2ui5_*` object still renames cleanly. Keep to it in review.
- English for code, comments, commit messages, pull requests and issues.
- All text files are LF-only (`.gitattributes`).
- The ecosystem-wide rules — workflow and npm-script naming, toolchain versions,
  which documentation files exist, commit style — live in
  [CONVENTIONS.md](https://github.com/abap2UI5/abap2UI5/blob/main/.github/shared/CONVENTIONS.md)
  and bind this repository too.

## Namespace rename

`npm run rename` (CI: the `rename` job of `ci`) and the manual `build-rename` workflow
are abap2UI5's namespace rename for this addon - `.github/scripts/rename.mjs`,
the same file in every addon that has one. Every `z2ui5_` object becomes
`<name>_...`, for a customer name such as `ZMYUI5` or a registered namespace
such as `/CA2UI5/` (at most 10 characters), and so does every reference to
abap2UI5 and to the addons this one builds on: the branch `rename_<name>` runs
on an abap2UI5 renamed with the same name by its own `build-rename`. What
follows from it:

- Every object name has at most 25 characters (a transparent table
  11, an ICF node 10) - 30 minus what the longest new name adds.
- No literal names a `z2ui5_` object: the rename rewrites references, never a
  literal. Derive the name - from a typed reference, or behind the prefix of
  the class's own name.
- A change that spans several repositories: `RENAME_DEPS_FROM=<dir> npm run
  rename` takes the dependencies from the clones in `<dir>`.
