# AGENTS.md

Single source of truth for agents working on **app-basis-tools**.

The basis tools: admin tools of SAP GUI in the browser, each an app of its
own - display, maintain, export and import the content of database tables,
move tables to another system as a file, all entries of many tables on a transport request, the application log (SLG1), transports of copies, background jobs (SM37),
change documents, number ranges (SNRO), lock entries (SM12), business
documents (OAOR), the tRFC/qRFC monitor (SM58), IDocs (WE02), short dumps
(ST22) and the approval inbox of the workflow (SBWP) - behind an
authorization hook and a start page that shows only the tools that work on
the system. The successor of table-maintenance, se16n and
table-content-loader (2026-11), which stay as they are: every object here has
a name of its own, so both install side by side.

## What this repository is

A **source** repository in the abap2UI5 ecosystem: humans and agents edit here,
and CI gates every change. It is installed with abapGit and depends on the
[abap2UI5](https://github.com/abap2UI5/abap2UI5) core at runtime.

## Layout

| Path | Contents |
| --- | --- |
| `src/00/` | The authorization hook `z2ui5_if_asc_auth` (an action per tool, `check_authorized( action, object )`) and its default `z2ui5_cl_asc_auth` (found by its interface like ui-toolkit's `z2ui5_cl_utk_layo_auth`; `check_available( )` for the start page); the selection helpers `z2ui5_cl_asc_sel` (a select-option as the util methods take it) |
| `src/01/` | The apps (`z2ui5_cl_asc_app_*`): the start page (`_start`), the selection (`_select`, also the entry of the maintenance in its maintain mode, and `get_where( )`, the WHERE clause of a filter on the fields of a table only), the result list of the display (`_display`), the maintenance (`_maint`) and the view cluster (`_cluster`); the row popup `z2ui5_cl_asc_pop_edit` |
| `src/02/` | Export and import: `z2ui5_cl_asc_file` (a table as an XLSX, CSV or JSON file and back) and `z2ui5_cl_asc_file_xlsx`, the wrapper of the XLSX class |
| `src/03/` | The application log `z2ui5_cl_asc_app_log` (SLG1) - Standard ABAP and ABAP Cloud; its mode Condensed (each distinct message of all logs found, with category and count - `condense_log`, `condensed_list`, `filter_heads` are pure and unit-tested) selects by the `BALHDR` fields transaction, program, problem class and log mode on Standard ABAP only |
| `src/04/` | Transport of copies `z2ui5_cl_asc_app_toc` and the description of a new one `z2ui5_cl_asc_toc_descr` - a port of abapToC (MIT, Marcin Kaszuba) via abap2UI5-addons/fork-abapToC; Standard ABAP only |
| `src/05/` | Background jobs `z2ui5_cl_asc_app_job` (SM37): the list, Job Finder (Standard only, job_find per report, current variants), the job log, Cancel (`job_cancel`, hook action `job_cancel`) and Schedule through ui-toolkit's job popup (`job_schedule`) - Standard ABAP and ABAP Cloud; ABAP Cloud has no API that lists jobs, so there the list is the popup's history of the user (`z2ui5_cl_utk_pop_job=>history_read( )`) with the status of each job (`row_by_history`, `check_cancellable` are pure and unit-tested). A job cancelled is looked up on the server (`mt_row_read`, the history), never taken from the browser |
| `src/06/` | Change documents `z2ui5_cl_asc_app_chdoc` - Standard ABAP and ABAP Cloud |
| `src/07/` | Number ranges `z2ui5_cl_asc_app_numrange` (SNRO / SNUM) - Standard ABAP only |
| `src/08/` | Lock entries `z2ui5_cl_asc_app_lock` (SM12), ported from lock-manager's `z2ui5_cl_lock_app_sm12` - Standard ABAP only |
| `src/10/` | The mass transport: the app `z2ui5_cl_asc_app_mass_tr` (all entries of the tables of a selection on one transport request, the successor of a SAP GUI report that did the same into a fixed request) and its engine `z2ui5_cl_asc_mass_tr` (the selection, the checks of delivery class and SCC4, the generic key `*`, the recording) - Standard ABAP only |
| `src/11/` | Business documents `z2ui5_cl_asc_app_bds` (OAOR): the documents of a BDS object - list, show an image, download, delete - through the `bds_*` methods of ui-toolkit's context copy - Standard ABAP only |
| `src/12/` | The tRFC and qRFC monitor `z2ui5_cl_asc_app_rfc` (SM58 / SMQ1 / SMQ2): `trfc_search`, `qrfc_out_get_overview`, `qrfc_in_get_overview` - read-only, Standard ABAP only |
| `src/13/` | IDocs `z2ui5_cl_asc_app_idoc` (WE02 / WE05): `idoc_search`, the status records of the IDoc chosen (`idoc_get_status`) - read-only, Standard ABAP only |
| `src/14/` | Short dumps `z2ui5_cl_asc_app_dump` (the list of ST22): `dump_search` - read-only, Standard ABAP only |
| `src/15/` | The approval inbox `z2ui5_cl_asc_app_inbox` (SBWP): the work items of the current user (`wf_get_worklist` without a user), the detail (`wf_get_detail`) and the actions `wf_decide`, `wf_complete`, `wf_reserve`, `wf_release`, `wf_forward` - Standard ABAP only. What is offered for an item is the pure `offer( )`; before every action `check_action( )` looks the item up in a fresh read of the user's worklist, checks the offer and asks the hook with the task (`inbox_decide`, `inbox_reserve`, `inbox_forward`). The inbox of another user is not offered: `inbox_other_user` exists in the hook for a system's own class and is refused by default |
| `src/09/` | The table transfer: the app `z2ui5_cl_asc_app_transfer` (export tables into a package, import a package) and its engine `z2ui5_cl_asc_transfer` (the package layout, the comparison of fields and rows, the read and the write) - Standard ABAP and ABAP Cloud; a line of an export is a table or a pattern (`ZTAB*`, `-ZTAB_LOG`): `resolve_requests( )` makes tables of the patterns - `get_pattern_range`, `find_tables` (the util's `ddic_find_tables` - `DD02L` by a name range -, which the mass transport calls as well; Standard ABAP only) and the pure `expand_requests`; the tables of an export are kept as a selection variant of ui-toolkit (`z2ui5_cl_utk_var_pop_save` / `_read`, handle `ZASC_TRANSFER`, one range line per line typed, a pattern as typed), and an import asks for a transport request unless the user switches that off (`record_unchanged` of `import_table( )` also records the rows of the package the table has unchanged) |

**The README screenshots are generated** (`docs/img/`, outside abapGit's
`/src/`): `npm run screenshots` (`scripts/screenshots.mjs`) runs the app
classes on the transpiled runtime of `npm run unit`, behind the real
frontend in headless Chromium, with the demo rows of
`scripts/screenshots-data.mjs` in place of the util methods that read SAP
data - CONTRIBUTING.md, "Screenshots". Not a gate and not part of `npm run
check`: it needs the unit build, a browser and the UI5 CDN. No demo data in
`src/` for it; a view that changed gets its picture regenerated and looked
at.

**One package per tool, one app class per tool.** Every tool app starts
alone (`?app_start=`) and embeds like `z2ui5_cl_asc_app_maint`: the public
attributes `mo_parent_view` (the node it renders into, set by the embedder
before each `main( )`, never kept in the draft) and `mv_view_display` (set by
the app, read and cleared by the embedder). Embedded, a tool uses sap.m
controls only - the root of the embedder's view declares the namespaces. A
tool initializes on a flag of its own (or its select-options being unbound),
never on `check_on_init( )`, which is the embedder's first roundtrip.

**No SAP API call of its own.** The owner's rule: this repository calls no
function module and no SAP class and reads no SAP table - every such access
is a method of ui-toolkit's `z2ui5_cl_utk_util_context` (the vendored
abap-util copy): the locks (`lock_call_function`, which names the owner of a
foreign lock), the types (`rtti_describe_by_name`, `rtti_get_t_attri_by_*`,
`rtti_create_tab_by_comps`, `rtti_get_type_kind`, `rtti_get_classname_by_ref`,
`rtti_get_ref_type_name`, `rtti_get_ddic_name`), the constants of
`cl_abap_typedescr` and `cl_abap_char_utilities` (`cv_typedescr_*`,
`cv_char_util_*`), `uuid_get_c32`, `hash_string`, `url_decode`, the
dictionary (`ddic_get_table_info` for `DD02L`, `TDDAT` and `TADIR`,
`ddic_find_tables`), the client settings of SCC4 (`sys_get_client_settings`,
`T000`), the log headers and the log memory (`bal_get_headers`,
`bal_refresh`) and the recording of table keys on a request
(`tr_add_table_keys`). A method that is missing there is added there (below,
"Utilities"), never worked around here and never as a helper of this
repository. There is no exception to it (2026-12): no `CALL FUNCTION`, no
`cl_*` / `if_*` of SAP and no statement on a SAP table is left in `src/`,
and none is added. What a util method does not carry stays here, in front of
the call: the plain-name check of a table name, the default group `&NC&`,
the texts of the tools ("Choose a transport request", what ABAP Cloud cannot
do), an empty selection that finds nothing.

Not meant by the rule, and staying: the dynamic `SELECT`, `INSERT`, `MODIFY`
and `DELETE` on the table the user names (the display, the maintenance, the
view cluster, the transfer - reading and writing any table is what these
tools are), `COMMIT WORK` / `ROLLBACK WORK`, the attributes of a type
description the util hands out (`kind`, `type_kind`, `length`, `decimals`),
`sy-` fields, the exception classes of the language (`cx_root`, `cx_sy_*`),
`CREATE OBJECT ... TYPE (class)` for the implementation of the hook, and the
marker interface `if_serializable_object`.

**Every tool asks the hook** (`z2ui5_cl_asc_auth=>check( )`) before it shows
or changes anything, and again for the object of a writing action (the
source request of a transport of copies, the lock object of each lock
deleted); the start page shows a tile where `check_available( )` is true. A
new tool gets an action in `z2ui5_if_asc_auth=>cs_action`, its transaction
in `get_tcode( )`, `cloud_supported( )` if it runs on ABAP Cloud and an entry
in `z2ui5_cl_asc_app_start=>get_tools( )`. A tool that calls a util method
which raises on ABAP Cloud (`x_raise_on_cloud`) is Standard-only: it checks
`check_abap_cloud( )` and says so instead of failing.

The table transfer (`src/09`) writes any table it is given, so its fences
are part of its contract - keep them when you change it: the engine
`z2ui5_cl_asc_transfer` asks no authorization and never commits (the app
does both: `table_export` / `table_import` per table at the test run and
again at the import, `table_import_prod` for a productive client, one
`COMMIT WORK` for all tables or a `ROLLBACK WORK`); the tables and the rows
of an import come from the package kept on the server (`mv_package`) and the
plans of the last test run (`mt_plan`) - of what the browser sends back only
the mode of a table is read; nothing is imported without a test run of the
modes on the screen, and `import_table( )` refuses when its plan is no longer
the one confirmed (`expected`). The package layout has a version
(`mc_version`): a change that an older reader would misread raises it. The
engine is pure where it can be (`serialize`, `deserialize`,
`compare_fields`, `compare`) - that is what its unit tests cover; the
database half has no test of its own, a test would write to a table of the
system it runs on.

The mass transport (`src/10`) has the same kind of fences: the engine
`z2ui5_cl_asc_mass_tr` asks no authorization and never commits; the app asks
`table_transport` per table at the test run and again before it records, and
ends the LUW with one `COMMIT WORK` or a `ROLLBACK WORK`. The tables recorded
are those of the last test run kept on the server (`mt_plan`), never the
list the browser sends back, and nothing is recorded while the selection on
the screen is not the one tested (`mv_selection_tested`) or one table of it
cannot be. It records the generic key `*` (`<client>*` client-dependent), as
the report it replaces - not the keys of the rows. The recording is not in
ui-toolkit (its `bus_tr_add` writes the key of every row): when it moves
there, the engine calls it instead.

The maintenance with a selection (`mt_filter`, `mv_where`) reads, saves and
deletes the rows of that selection only: `get_data( )` and the optimistic
check (`check_db_unchanged( )`) read with `mv_where`, `check_new_keys_free( )`
refuses a row added whose key is in the database outside the selection, and
after a save the rows are read again. Keep every new read of the table on
`mv_where`, or a save compares the selection with the whole table.

## main is 7.50 code, `702` is built from it

`main` is written in v750 syntax with ABAP SQL in strict mode (the `@` of the
host variables, `UP TO n ROWS` behind `INTO`), so the same code serves ABAP
Cloud, S/4HANA and NetWeaver 7.50 on. `abaplint.jsonc` lints it as v750; its
`downport` rule keeps it downportable to 7.02, and
`.github/abaplint/abap_cloud.jsonc` checks it against the released APIs of
ABAP Cloud (`npm run check:cloud`).

The branch `702` (NetWeaver 7.02 - 7.40) is generated: `npm run check:702`
(`.github/scripts/check-702.sh`) downports a scratch copy of `src/` in
`build/702` and checks it with `.github/abaplint/abap_702.jsonc`. ui-toolkit's
`main` is v750 code as well, so the script also clones the ui-toolkit commit
`.github/deps.json` pins into `build/702/ui-toolkit-702`, downports it with
ui-toolkit's own `abap_702.jsonc` and the config reads it as a local
dependency (no `url`). The published branch `702` has no such copy: `npm run auto_downport`
  rewrites its `abaplint.jsonc` with `.github/scripts/config-702.mjs` to read
  ui-toolkit's own branch `702`. `ci-702` publishes the copy on every push to `main`
(`npm run auto_downport`). Never commit to `702` by hand. 2026-11-29: the
former 7.02 `standard` became `main` with its SQL rewritten once, the branch
`cloud` is gone.

**ABAP SQL: commas in every list, `INTO` last** - `SELECT a, b FROM (tab)
WHERE ... ORDER BY a, b INTO TABLE @itab UP TO @n ROWS.` A statement with `@`
is checked in strict mode by the system: a list without commas does not
activate, and with a dynamic `FROM` or `WHERE` an `INTO` in the middle is
the warning *Possible runtime error: INTO/APPENDING clause should be at the
end of the SELECT*. abaplint reports neither (ui-toolkit's AGENTS.md has the
case, 2026-11-30); the 702 downport writes the classic order from this form.
**No `BYPASSING BUFFER`.** With `INTO` last, a newer release wants the
addition in the clause `OPTIONS` (warning *The addition "BYPASSING" has to
be used in the clause OPTIONS*), which 7.50 - 7.58 and abaplint's v750 do
not know; no form is right on every release. The maintenance (`get_data`,
`get_db_rows`) and the transfer (`read_rows`) read a buffered table through
its buffer (2026-12-03).

**A linter directive goes behind the declaration**, not between an ABAP Doc
block and it: `DATA mo_parent_view ... . " abap2ui5lint-disable-line <rule> --
<why>`. A comment line between `"!` and the declaration detaches the block
(*ABAP Doc comment is in the wrong position*).

The abap2UI5-linter rules `boolc-instead-of-xsdbool` and `lifecycle-is-initial`
are off (`abap2ui5lint.jsonc`): the code still carries `boolc( )` and
`IF client->check_on_init( ) IS NOT INITIAL` from its 7.02 days.

Names the 702 downport trips over - learned here: a variable named `format`
or `export` (the downport writes `format = ...`, read as the FORMAT
statement), and a parameter named `table` or `where`.

`mo_parent_view` of `z2ui5_cl_asc_app_maint` is the embedding contract: a view cluster hands
over **the element this app renders into**, normally the `sap.m.Page`. It used
to be the whole view, which the app then searched for a `Page` by name; the
generic view builder has no such lookup.

## Utilities: from ui-toolkit

This repository vendors no utilities of its own. It calls the abap-util
classes ui-toolkit carries for the addons built on it: `z2ui5_cl_utk_util_context`
(DDIC/RTTI reads, conversion exits, messages, URL parameters, CSV, JSON),
`z2ui5_cl_utk_util_xlsx` (the .xlsx writer and reader behind
`z2ui5_cl_asc_file_xlsx`) and `z2ui5_cx_utk_util_error`; JSON goes through
ui-toolkit's ajson copy.

1. **Nothing of abap2UI5-ext.** `z2ui5_cl_util*` and `z2ui5_cx_util_error`
   left the core with its `src/99/01` for abap2UI5-ext.
2. **A utility this repository needs and ui-toolkit has not** is added to ui-toolkit's
   copy (from the abap-util master, with its helpers), not here - ui-toolkit's
   AGENTS.md, "Utility Access".

## Dependencies

- [abap2UI5](https://github.com/abap2UI5/abap2UI5) — the framework, **pinned
  to a release tag** (the `"branch"` key of the core dependency, abap2UI5
  CONVENTIONS §9): users install a release next to this addon, so the checks
  run against that release and not against the framework's `main`. The three
  abaplint configs carry the pin (`abaplint.jsonc`,
  `.github/abaplint/abap_cloud.jsonc` and the downported `<tag>-702` form in
  `.github/abaplint/abap_702.jsonc`; the namespace rename
  clones the core at the pin of `abaplint.jsonc`); read and move it only with
  `scripts/core-pin.mjs` (`get` fails when they disagree). `bump-deps.yaml`
  moves it monthly to the newest release, in its one pull request
  (`bump-core.yaml` does it alone, by hand), and the scheduled run of `ci`
  lints once against the core's `main` as the canary (`core-pin.mjs set
  main`, never committed)
- [ui-toolkit](https://github.com/abap2UI5-addons/ui-toolkit) — the select-options
  (`z2ui5_cl_utk_var_filter`), the layouts (`z2ui5_cl_utk_layo_*`) and the
  popups (value help, search help, transport request, file upload, the
  message list `z2ui5_cl_utk_pop_log`, the text editor, the confirmation),
  and the utilities the tools run on (`bal_*`, `tr_*`, `job_*`,
  `changdoc_read`, `numrange_get_intervals`, `lock_*`, `auth_check*`,
  `trfc_search`, `qrfc_*_get_overview`, `idoc_*`, `dump_search`, `wf_*`) and
  the job popup `z2ui5_cl_utk_pop_job` with its history

ui-toolkit is pinned: `.github/deps.json` names its branch (`main`) and
commit. Since 2026-12-02 that ui-toolkit is written against the core's
`main`, where `z2ui5_if_client~window_bind_tab` is gone: against the release
1.152.0 its client test double no longer compiles and `npm run rename` fails,
so the core pin stands on `main` (`702`) until a core release without that
method exists - then `core-pin.mjs set <tag>` again; the `"branch"` of the ui-toolkit dependency in
`abaplint.jsonc` and `abap_cloud.jsonc` names the same branch, or the CI
template does not apply the pin (and a local run reads another commit),
and CI (the shared CI template of abap2UI5-addons, reusable workflows in
[rap-runtime](https://github.com/abap2UI5-addons/rap-runtime/blob/main/.github/ci/README.md))
resolves it there - in every abaplint config, in the rename and in
`npm run unit`. `bump-deps` moves the pin monthly, in its one pull request;
the weekly run of `ci` checks its tip, so an upstream rename is still noticed
while no pull request is open. `RENAME_DEPS_FROM=<dir>` takes a local checkout
for the rename. `abaplint.jsonc` and `abap_cloud.jsonc` read ui-toolkit as
written; `abap_702.jsonc` the copy `check-702.sh` downports (above).

CI: `ci` (abaplint v750 and ABAP Cloud, the abap2UI5-linter, the rename
check, the unit tests and `npm run check:702` - one job each), `ci-702`
(writes and lints the branch `702`, above), `build-rename`,
`bump-deps` - each a call of the template - and `bump-core` (the core release
pin, above).

## Build and verify

```sh
npm ci
npm run check
```

`npm run check` runs what CI runs but the unit tests - `npm run unit`. See [CONTRIBUTING.md](CONTRIBUTING.md)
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

**A result list is a `sap.m.Table` whose columns have a `width`** - every
column but the one that names the row (the job, the function module, the
work item) and those of running text (a description, an error text), which
share what is left: a date and time `11rem`, a user `8rem`, a status `7rem`.
In the lists of jobs, tRFC calls and queues the status pops in under the
row below a tablet (`minScreenWidth` `Tablet`, `demandPopin`), so on a phone
the name has the whole row: beside a status column a job or function name
of more than some 22 bold characters broke in the middle, at no underscore
(2026-12; `wrappingType` breaks at hyphens, not underscores, and a name cut
short is no name).
Without widths the fixed layout gives every column the same share of the
page, and a job or function name was broken in the middle because its column
got a seventh of it while a client column stood empty beside it. The name
column has no width on purpose: with one, name and status together are wider
than a phone and the status is cut off. The automatic layout
(`fixedLayout = false`) is no way out either: under pressure it squeezes the
short columns first and breaks `Reserved` after seven letters - seen on
OpenUI5 1.71 with the demo data. Every column that is not needed to
recognize the row has `minScreenWidth` (`Tablet`, `Desktop`) and
`demandPopin`: on a narrow screen it moves under the row instead of narrowing
the others - `SCREENSHOT_WIDTH=360` shows it (CONTRIBUTING.md). A row
of inputs above a list (the date range, Search) is an `HBox` with
`wrap = Wrap`: without it the row runs off the right edge of a phone. A
`DatePicker` with `valueFormat = yyyyMMdd` names `displayFormat = medium`
as well: without it OpenUI5 1.71 builds the placeholder of an empty picker
from the value format (*e.g. 20261231*); current releases default to
`medium` anyway. The
select-options above a list are ui-toolkit's (`z2ui5_cl_utk_var_filter`),
their layout is not set here - a tool passes the labels of its fields
(`t_label` of `factory_by_data( )`: "Job Name" for `JOBNAME`), since the
fields of a tool's `ty_s_sel` are strings without a data element; variants
and the tool's own reads keep the technical names.

**OpenUI5 1.71 is the floor, and the linter does not see every view.** The
abap2UI5-linter reconstructs a view that one method builds; a view whose
nodes travel through method parameters and return values
(`z2ui5_cl_asc_app_maint`: `render_main_head( )` returns the page,
`render_table( page )` fills it; `z2ui5_cl_asc_app_cluster`) is not
reconstructed: its attributes are read one by one, but not as members of a
control, so the version floor is not applied to them - `autoPopinMode`
(1.76), `SearchField.change` (1.77) and the button type `Success` (1.73)
stood in that view through a green gate (2026-12). The summary does not say
so where you would look: its last line (`19 files, 0 failing, 0 skipped`)
counts files the linter could not read at all; a view it could not
reconstruct shows only in the `views` and `gates` lines (`1 class produced
none`, `render 18 documents, 1 skipped (built in helper methods)`, per file
`skippedRender` in `--json`). Since 2026-12 that one skipped class is the
view cluster; the maintenance is counted as rendered, but what is rendered
is the small view of `render_table_input( )` (6 controls) - its main view is
still not reconstructed (an `autoPopinMode` put on its table is not
reported). Check such a view by hand against the `@since` of
`node_modules/@abap2ui5/linter/data/properties.json`. The maintenance pops
its columns in by `minScreenWidth` / `demandPopin` per column
(`column_min_screen_width( )`, unit-tested), which 1.71 has.

**The start page is a tile per tool with the icon in the tile's content**,
under the subtitle - not `headerImage`, which floats beside the title
without a gap: a title that fills its line ran into the icon.

The row of the maintenance (`mt_table`) has the fields of the table first
and the technical columns `ROW_ID` and `SELKZ` behind them
(`add_technical_comp( )`, unit-tested): ui-toolkit's layout manager shows the
first ten components of a row in a layout nobody saved, and in front the two
cost a table its last fields. The multi-edit table renders `SELKZ` first by
itself.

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
