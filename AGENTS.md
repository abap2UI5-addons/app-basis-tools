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
| `src/app/` | The apps (`z2ui5_cl_tc_app_*`): the start page (`_start`), the selection (`_select`, also the entry of the maintenance in its maintain mode, and `get_where( )`, the WHERE clause of a filter on the fields of a table only), the result list of the display (`_display`), the maintenance (`_maint`) and the view cluster (`_cluster`); the row popup `z2ui5_cl_tc_pop_edit` and the embedding interface `z2ui5_if_tc_embed` |
| `src/file/` | Export and import: `z2ui5_cl_tc_file` (a table as an XLSX, CSV or JSON file and back) and `z2ui5_cl_tc_file_xlsx`, the wrapper of the XLSX class |
| `src/util/` | **Vendored copies from abap-util, see below**: `z2ui5_cl_tc_util_context`, `z2ui5_cx_tc_util_error`, `z2ui5_cl_tc_util_xlsx` |
| `src/ajs/` | ajson, **vendored** from [abap-util/mirror-ajson](https://github.com/abap-util/mirror-ajson) by `.github/scripts/vendor-mirror.mjs` (`.github/vendor-mirror.json`, renamed to `z2ui5_*_tc_ajs*`) - never edited here, `noIssues` in every abaplint config |

The maintenance with a selection (`mt_filter`, `mv_where`) reads, saves and
deletes the rows of that selection only: `get_data( )` and the optimistic
check (`check_db_unchanged( )`) read with `mv_where`, `check_new_keys_free( )`
refuses a row added whose key is in the database outside the selection, and
after a save the rows are read again. Keep every new read of the table on
`mv_where`, or a save compares the selection with the whole table.

Names the 702 downport trips over - learned here: a variable named `format`
or `export` (the downport writes `format = ...`, read as the FORMAT
statement), a parameter named `table` or `where`, and `BYPASSING BUFFER`
behind `ORDER BY` (keep it right after `FROM`).

`z2ui5_if_tc_embed~mo_parent_view` is the embedding contract: a view cluster hands
over **the element this app renders into**, normally the `sap.m.Page`. It used
to be the whole view, which the app then searched for a `Page` by name; the
generic view builder has no such lookup.

## The utility copy principle

`z2ui5_cl_tc_util_context` is a **renamed copy** of `zabaputil_cl_util_context`
from the [abap-util](https://github.com/abap-util/abap-util) master catalog,
**trimmed to the members this repository uses** (DDIC/RTTI reads, conversion
exits, messages, URL parameters) plus the private helpers, types and constants
those need. `z2ui5_cx_tc_util_error` is `zabaputil_cx_util_error`, renamed and
copied as-is, and `z2ui5_cl_tc_util_xlsx` is `zabaputil_cl_util_xlsx`, renamed
and copied as-is. abapGit has no dependency management, so utilities are
vendored, not referenced. It is the union of the copies of table-maintenance,
se16n and table-content-loader (2026-11).

1. **Nothing of abap2UI5-ext.** `z2ui5_cl_util*` and `z2ui5_cx_util_error`
   left the core with its `src/99/01` for abap2UI5-ext; every
   utility call goes through `z2ui5_cl_tc_util_context`, every utility exception is
   `z2ui5_cx_tc_util_error`.
2. **New methods are added locally** to `z2ui5_cl_tc_util_context`; if abap-util
   already has the method, copy it from there with its private helpers.
3. **Periodic AI sync-back** merges what was added or fixed here into abap-util.
4. **Keep the copies close to the master.** `abaplint.jsonc` excludes both files
   from the style rules the master does not follow (`avoid_use`,
   `slow_parameter_passing`, `align_pseudo_comments`,
   `classic_exceptions_overlap`, `prefer_string_template`); do not reformat
   them.

`.github/abap-util.json` names the copies and their masters for abap-util's
`sync-check`: with abap-util checked out next to this repository,
`node ../abap-util/.github/scripts/sync-check.mjs --consumer . --report`
lists every method whose body or declaration differs from the master and
every method only this copy has. `commit` is the abap-util commit the copies
match: run the script without `--report` at that commit and it fails on any
difference that is not named under `settled` or `own`. After a refresh, set
`commit` to the commit the copies were taken from.

## Dependencies

- [abap2UI5](https://github.com/abap2UI5/abap2UI5) — the framework, **pinned
  to a release tag** (the `"branch"` key of the core dependency, abap2UI5
  CONVENTIONS §9): users install a release next to this addon, so the checks
  run against that release and not against the framework's `main`. The three
  abaplint configs carry the pin (`abaplint.jsonc`,
  `.github/abaplint/abap_cloud.jsonc` and the downported `<tag>-702` form in
  `.github/abaplint/abap_702.jsonc`; the namespace rename clones the core at
  the pin of `abaplint.jsonc`); read and move it only with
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
the weekly run of `ci` checks its `main` tip, so an upstream rename is still
noticed while no pull request is open. A local `npm run check` clones its
`main`; `RENAME_DEPS_FROM=<dir>` takes a local checkout for the rename.

CI: `ci` (abaplint Standard and Cloud, the abap2UI5-linter, the rename check
and `npm run check:702` - one job each; `check:702` is the 7.02 gate of a
pull request: `.github/scripts/check-702.sh` downports a scratch copy of
`src/` in `build/702` and lints it with `.github/abaplint/abap_702.jsonc`,
`src/` itself is never rewritten), `ci-702` (writes and lints the downported branch `702`),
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

- ABAP object names are `z2ui5_<type>_tc_*`: an app has `_app_` in its name
  (`z2ui5_cl_tc_app_maint`), a popup `_pop_` (`z2ui5_cl_tc_pop_edit`), a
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
