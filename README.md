# app-table-cockpit

[![abap2UI5-addons](https://img.shields.io/badge/abap2UI5--addons-app-1873b4)](https://github.com/abap2UI5-addons)
[![ABAP](https://img.shields.io/badge/ABAP-Cloud%20%7C%20Standard%20%E2%89%A5%207.02-blue)](#installation)
[![abap2UI5](https://img.shields.io/badge/requires-abap2UI5-blue)](https://github.com/abap2UI5/abap2UI5)
[![ui-toolkit](https://img.shields.io/badge/requires-ui--toolkit-blue)](https://github.com/abap2UI5-addons/ui-toolkit)
[![License](https://img.shields.io/github/license/abap2UI5-addons/app-system-cockpit)](LICENSE)
<br>
[![CI](https://img.shields.io/github/actions/workflow/status/abap2UI5-addons/app-system-cockpit/ci.yaml?branch=main&label=CI)](https://github.com/abap2UI5-addons/app-system-cockpit/actions/workflows/ci.yaml)
[![7.02](https://img.shields.io/github/actions/workflow/status/abap2UI5-addons/app-system-cockpit/ci-702.yaml?branch=main&label=7.02)](https://github.com/abap2UI5-addons/app-system-cockpit/actions/workflows/ci-702.yaml)

**Display and maintain the content of database tables in your browser - no
Eclipse or SAP GUI installation needed.** Choose a table and select its rows
with select-options and saved selection variants, then either look at them
(the classic SE16) or add, edit, copy and delete them (the classic SM30), with
value helps from check tables, fixed values and search helps and the changes
recorded on a transport request. Both export the rows as XLSX, CSV or JSON;
the maintenance imports such a file back. For developers and admins who work
with customizing and Z tables, on ABAP Cloud as well as on Standard ABAP.

> app-table-cockpit is the successor of
> [table-maintenance](https://github.com/abap2UI5-addons/table-maintenance),
> [se16n](https://github.com/abap2UI5-addons/se16n) and
> [table-content-loader](https://github.com/abap2UI5-addons/table-content-loader).
> Those stay as they are; every object here has a name of its own
> (`z2ui5_*_asc_*`), so it installs next to them - see
> [Switching](#switching-from-table-maintenance-se16n-or-table-content-loader).

> Part of [abap2UI5-addons](https://github.com/abap2UI5-addons) - addons and apps for [abap2UI5](https://github.com/abap2UI5/abap2UI5), installed with [abapGit](https://abapgit.org). Documentation: [abap2ui5-addons.github.io/app-system-cockpit](https://abap2ui5-addons.github.io/app-system-cockpit/).

<img width="700" alt="Table maintenance with the entries of a database table" src="https://github.com/user-attachments/assets/51a1d7e5-ca7e-4359-9e12-39b00b3c11bf">

## Why

Maintaining a table usually means SM30 with a generated maintenance view in
SAP GUI - and on ABAP Cloud there is no SAP GUI at all. the maintenance
needs nothing generated per table: it reads the table's structure at runtime
and builds the maintenance screen from it, in the browser.

Good for:

- **Customizing and Z tables** that need a quick maintenance screen.
- **ABAP Cloud systems** without SM30.
- **Several tables on one page** - the view cluster `z2ui5_cl_asc_app_cluster` shows a
  tab per table and the maintenance of the selected one below it, with one
  transport request for all of them.
- **Embedding** - an app of your own can render the maintenance into its page
  through the public attributes and methods of `z2ui5_cl_asc_app_maint`, the way `z2ui5_cl_asc_app_cluster` does.

- **Only looking** - the display (`z2ui5_cl_asc_app_select`, then
  `z2ui5_cl_asc_app_display`) shows the rows of a selection, formerly the
  addon se16n.
- **Moving content** - export the rows as XLSX, CSV or JSON, edit the file,
  import it into the maintenance and save it with a transport request,
  formerly the addon table-content-loader.

## Installation

**Requirements**

- ABAP Cloud (S/4 Public Cloud, BTP ABAP Environment, S/4 Private Cloud or
  On-Premise with ABAP for Cloud), S/4HANA and NetWeaver 7.50 or higher: the
  branch `main`
- NetWeaver 7.02 - 7.40: the branch `702`, downported from `main` with
  abaplint on every push - pull abap2UI5 and ui-toolkit from their `702`
  branches as well
- [abap2UI5](https://github.com/abap2UI5/abap2UI5)
- [abap2UI5-addons/ui-toolkit](https://github.com/abap2UI5-addons/ui-toolkit) - the
  select-options, the column layouts, the value and search helps and the
  transport request popup (the same branch model: `main`, `702`)

**Steps** - with [abapGit](https://abapgit.org), in this order:

1. [abap2UI5](https://github.com/abap2UI5/abap2UI5)
2. [abap2UI5-addons/ui-toolkit](https://github.com/abap2UI5-addons/ui-toolkit)
3. this repository - branch `main`, or `702` below 7.50

**Switched (2026-11-29).** The branches `standard` and `cloud` are no more:
`main` serves ABAP Cloud and 7.50 on, `702` the releases before.

**Start** - the start page has a tile for each app:

```
?app_start=z2ui5_cl_asc_app_start
```

| App | Start | What it does |
|---|---|---|
| Display Table | `?app_start=z2ui5_cl_asc_app_select` | the selection, then the rows (at most 100 shown, 10,000 exported) with a layout of your own |
| Maintain Table | `?app_start=z2ui5_cl_asc_app_maint` | the selection, then the maintenance of its rows |

The maintenance opens a table directly with the URL parameter `table`:

```
?app_start=z2ui5_cl_asc_app_maint&table=<TABLE_NAME>
```

Without the parameter (and without a launchpad startup parameter `table`) the
app opens the selection first (`z2ui5_cl_asc_app_select` in maintain mode): the
table name, select-options for every field and the selection variants the
display uses too. **Maintain** opens the rows of that selection;
**Selection** at the bottom of the maintenance goes back to it. Add `&readonly=X` (URL
or launchpad startup parameter) to show the table without any way to change
it. In the launchpad, a tile's startup parameter `table` wins over a URL
parameter of the same name, and `readonly=X` from either source switches the
read-only mode on - a URL cannot widen or lift what the tile configured. Both
are parameters the browser sends, not an authorization: restrict who may
change which table with the authorizations of your system.

A table with a column `ROW_ID` or `SELKZ` of its own cannot be maintained
here: the app uses both names for its technical columns (the row id and the
multi-edit selection), and refuses such a table with a message.

From an app of your own, start it with the factory - the table, and
optionally a configuration (`z2ui5_cl_asc_app_maint=>ty_s_config`) and a filter
(`z2ui5_cl_utk_util_context=>ty_t_filter_multi`, the result of the select-options
of ui-toolkit):

```abap
client->nav_app_call( z2ui5_cl_asc_app_maint=>factory(
    i_table  = `ZMY_TABLE`
    i_config = VALUE #( read_only       = abap_false
                        layout_handle04 = lv_org_unit )
    i_filter = VALUE #( ( name    = `LAND1`
                          t_range = VALUE #( ( sign = `I` option = `EQ` low = `DE` ) ) ) ) ) ).
```

- `i_filter` - only the rows of the filter are read, saved and deleted. A
  condition on a name that is no field of the table is left out.

- `read_only` - display only: no Add, Copy, Delete, multi-edit, Save or
  transport, and the row popup opens with every input disabled. The URL
  parameter `readonly` can only switch it on, never off.
- `layout_handle04` - the fourth key of the saved column layouts. The layouts
  of ui-toolkit are stored under `handle01` = the class name
  (`Z2UI5_CL_ASC_APP_MAINT`, or its renamed name), `handle02` = the table,
  `handle03` = `SIMPLE_VIEW` and `handle04` = this value - e.g. an
  organisational unit, so that each one keeps layouts of its own. Empty (the
  default): one set of layouts per table, as before.

The row popup `z2ui5_cl_asc_pop_edit` can be called on its own as well, with a
table that has a component `ROW_ID` and the DFIES of the fields to show -
`z2ui5_cl_asc_pop_edit=>factory( io_table = REF #( lt_rows ) iv_row_id = ...
it_dfies = ... iv_edit_mode = abap_true iv_tabname = ... )`, optionally
`is_layout`, `iv_copy_mode`, `iv_read_only`; read the result back from its
`mt_data` once the popup returned.

For **several tables on one page**, start the view cluster `z2ui5_cl_asc_app_cluster`
with a comma-separated list of tables and an optional page title - as URL
parameters or launchpad startup parameters of the same names:

```
?app_start=z2ui5_cl_asc_app_cluster&tables=<TABLE_1>,<TABLE_2>&title=<TITLE>
```

The cluster opens only the tables of that list - a tab key the browser sends
for any other table is ignored - and a tile's startup parameter `tables`
wins over the URL parameter.

### Switching from table-maintenance, se16n or table-content-loader

The old apps stay unchanged and can stay installed. app-table-cockpit has
names of its own and builds on ui-toolkit instead of layout-management and
popups, so install ui-toolkit first. Saved layouts and selection variants of
the old apps are not taken over - users save them again. Then replace the
names - in launchpad tiles and `?app_start=` links too:

| Before | app-table-cockpit |
|---|---|
| `z2ui5_cl_tm_001` (table-maintenance) | `z2ui5_cl_asc_app_maint` |
| `z2ui5_cl_tm_002` (table-maintenance) | `z2ui5_cl_asc_app_cluster` |
| `z2ui5_cl_tm_pop` (table-maintenance) | `z2ui5_cl_asc_pop_edit` |
| `z2ui5_if_tm_001` (table-maintenance) | the public attributes of `z2ui5_cl_asc_app_maint` |
| `z2ui5_cl_tm_context`, `z2ui5_cx_tm_error` | `z2ui5_cl_utk_util_context`, `z2ui5_cx_utk_util_error` (ui-toolkit) |
| `z2ui5_cl_tm_se16_01`, later `z2ui5_cl_se16_app_01` (se16n) | `z2ui5_cl_asc_app_select` |
| `z2ui5_cl_tm_se16_02`, later `z2ui5_cl_se16_app_02` (se16n) | `z2ui5_cl_asc_app_display` |
| `z2ui5_cl_tcl_app_00` (table-content-loader, the start page) | `z2ui5_cl_asc_app_start` |
| `z2ui5_cl_tcl_app_01` - `_06` (table-content-loader) | **Export** in the display and the maintenance, **Import** in the maintenance |
| `z2ui5_cl_tcl_xlsx`, `z2ui5_cl_tcl_xlsx_api` (table-content-loader) | `z2ui5_cl_utk_util_xlsx` (ui-toolkit), `z2ui5_cl_asc_file_xlsx` |

What changes beyond the names:

- **The layouts of the maintenance** are saved under the class name
  (`handle01`). Copied over, they still carry `Z2UI5_CL_TM_001`; move them to
  the new name once, e.g. with ui-toolkit's layout manager:

  ```abap
  DATA handle01 TYPE z2ui5_cl_utk_layo_manager=>ty_r_handle.
  handle01 = VALUE #( ( sign = `I` option = `EQ` low = `Z2UI5_CL_TM_001` ) ).
  DATA(heads) = z2ui5_cl_utk_layo_manager=>select_layouts_by_range( handle01   = handle01
                                                                    all_users  = abap_true
                                                                    check_auth = abap_false ).
  z2ui5_cl_utk_layo_manager=>copy_layouts( t_copy     = VALUE #( FOR h IN heads
                                                                 ( guid     = h-guid
                                                                   handle01 = `Z2UI5_CL_ASC_APP_MAINT`
                                                                   handle02 = h-handle02
                                                                   handle03 = h-handle03
                                                                   handle04 = h-handle04 ) )
                                           check_auth = abap_false ).
  ```

  The layouts and selection variants of the display keep their handle
  (`ZSE16`) and need nothing.
- **The loader's apps are gone.** Their work is the export of the display
  and the maintenance and the import of the maintenance; the import writes
  through the normal save, with the transport request and the checks of the
  maintenance.

### Parallel installation (namespace rename)

To run a second copy next to the original in the same system, rename it the
way abap2UI5 itself is renamed: run the workflow **build-rename** (Actions →
build-rename → Run workflow) with the name your abap2UI5 installation was
renamed to - e.g. `ZMYUI5` or `/CA2UI5/`. It pushes the branch `rename_<name>`, in
which every object and every reference to abap2UI5 and to the addons this one
needs carries that name; pull it with abapGit. Rename abap2UI5 and every addon
of the installation with the same name.

## Usage

1. Start the app with the table you want to maintain (see above). The entries
   come up in a table; search them with the search field, choose and arrange
   the columns with the layout settings button (ui-toolkit).
2. Press a row to edit the entry in a popup (`z2ui5_cl_asc_pop_edit`), with value
   help from check tables, fixed values and search helps. **Add** opens the
   same popup for a new entry.
3. Switch to multi-edit mode in the menu at the bottom to select several rows
   and delete or copy them.
4. **Save** writes the changes to the database. If no transport request has
   been chosen yet, a popup asks for one first; the menu also records all
   entries on a transport request or changes the request.

### Saving, transport and locking

- **Client settings (SCC4).** On Standard ABAP, for a client-dependent
  customizing table (delivery class C or G), the save follows the logon
  client's change option (`T000-CCCORACTIV`) as SM30 does: with *no changes
  allowed* nothing is saved, and with *automatic recording* a transport
  request is required - **No Transport** opens the request popup again. Not
  checked: the cross-client setting (`T000-CCNOCLIIND`) for cross-client
  tables, *no transports allowed* (a request chosen there is used as
  chosen) and tables of other delivery classes. The request popup offers your modifiable customizing
  tasks only, so the entries of a cross-client table may be refused by the
  request as well.
- **ABAP Cloud records nothing on a transport request.** The request popup
  of ui-toolkit has no Cloud implementation yet, so there the save writes the
  database without asking for a request, and the menu has no transport
  entries.

- **One LUW.** Save writes the database first - the deleted rows, then the
  rows of the table - and records the rows and the deletions on the transport
  request after that, with one `COMMIT WORK` for both. A database error rolls
  everything back and records nothing; a transport error after the database
  write rolls the database changes back as well. Either way the message says
  that nothing was saved, and the changes stay on the screen.
- **Deletions are computed per save** from the keys read from the database
  and the rows on the screen. A save that is refused keeps them pending, the
  next one executes them; **Transport all entries** records the rows of the
  table only, never a deletion that was not saved.
- **Lock while editing** (Standard ABAP). The first change - **Add**, a row
  opened for editing, the switch to multi-edit - locks the table with
  `ENQUEUE_E_TABLE` (the table name and, for a client-dependent table, the
  logon client) and switches the abap2UI5 session to stateful
  (`client->set_session_stateful`), so the lock outlives the request. Another
  user who starts a change gets a message with your user name; a row they
  open is shown read-only. The lock is released, and the session made
  stateless again, as soon as nothing is left to save (after a save outside
  multi-edit, a refresh, a cancelled popup, leaving multi-edit without
  changes), on a tab change in `z2ui5_cl_asc_app_cluster`, and with the session
  itself when the browser is closed or the session times out. The page has
  no back button of its own: a launchpad back or home with unsaved changes
  keeps the lock until the session times out. An app that embeds the
  maintenance and drops the instance releases the lock with
  `release_lock( client )` of `z2ui5_cl_asc_app_maint`, the way `z2ui5_cl_asc_app_cluster`
  does on a tab change.
- **The save checks again**, whatever happened to the session: it takes the
  lock for its own request and compares the database with what was read (the
  key and a hash of every row). Rows added, changed or deleted by someone
  else since the read are not overwritten - the save is refused with a
  message, and a refresh shows the current entries.

Limits: the lock is the app's own whole-table lock - it keeps two users of
this app (and tools that lock the whole table with `E_TABLE`) apart, not a
program that writes the table without locking it; the optimistic check
covers that case at save time. A stateful session holds a work process per
editing user while the lock is held. A page reloaded while it holds a lock
leaves the lock to the old session until that session ends - the message
then says it is your own lock in another session. ABAP Cloud has no
`E_TABLE` lock object: there the app takes no lock and stays stateless, and
the optimistic check alone protects the save. The check reads the whole
table before and after each save, which is meant for customizing-sized
tables.

### Edit entries
<img width="700" alt="Popup to edit an entry with value help" src="https://github.com/user-attachments/assets/3dc1de8d-4025-48c0-9372-79fd20c4279c">

### A selection of rows

With a selection the maintenance reads, saves and deletes only the rows of
that selection - a table too large to show whole can be maintained in parts.
The checks before a save work on the selection as well: the optimistic check
compares the rows of the selection with the database, and a row added whose
key belongs to an entry outside the selection is refused instead of
overwriting it unseen. After a save with a selection the rows are read again,
so a row that no longer matches the selection is no longer shown.

### Export and import

**Export** at the bottom of the display and of the maintenance writes the
rows as XLSX, CSV or JSON, in the columns and the order of the layout:

- the display exports the rows of the selection, up to 10,000;
- the maintenance exports the rows as shown - the search applied, changes
  not saved yet included.

**Import** in the maintenance reads such a file (the format by its extension)
into the table: a row whose key is in the table updates it, any other row
is added. Nothing is written until **Save**, which records the rows on a
transport request like every other change. A value that does not fit its
column (a text in a number) stops the import with the row and the column.

XLSX takes the medium texts of the data elements as headers and maps them
back on import; a header with the field name works too. CSV and JSON name
the columns after the fields. Dates in CSV may be `YYYYMMDD`, `YYYY-MM-DD` or
`DD.MM.YYYY`. The classes behind it - `z2ui5_cl_asc_file`, the XLSX reader and
writer `z2ui5_cl_utk_util_xlsx` (from ui-toolkit) and its wrapper
`z2ui5_cl_asc_file_xlsx` - are in `src/02` and ui-toolkit.

## Features

* Display the rows of any database table, with select-options, selection
  variants and layouts (`z2ui5_cl_asc_app_select`)
* Add, edit, copy and delete entries of any database table - all of them or
  the rows of a selection
* Export as XLSX, CSV or JSON; import into the maintenance
* Value help from check tables, fixed values and search helps
* Column layouts saved as variants (ui-toolkit)
* Changes recorded on a transport request, in one LUW with the database
  changes
* Edit lock with the name of the user who holds it, and an optimistic check
  before each save (see [Saving, transport and locking](#saving-transport-and-locking))
* Read-only mode (`readonly=X` or the factory configuration)
* Texts borrowed from SAP data elements and message classes, with an English
  fallback where a system lacks them (EWM, S/4HANA)
* Several tables on one page (`z2ui5_cl_asc_app_cluster`): a tab per table with its
  number of entries, one transport request handed on from table to table, and
  a confirmation before a tab change would discard unsaved changes
* After saving, the table buffer of a buffered table is reset
  (`SBUF_GENERIC_RESET`), so the change shows at once - Standard ABAP only,
  ABAP Cloud has no table buffer reset

## Commits

The abap2UI5 addons (ui-toolkit, app-table-cockpit and the others) share one
commit model:

- **The addon commits only in its own apps.** A popup or app of the addon
  that saves on a button of its own runs in a roundtrip of its own and ends
  its own LUW - `COMMIT WORK AND WAIT`, or `ROLLBACK WORK` on failure.
- **A library method commits only with `iv_commit = abap_true`.** Every
  public method that writes on behalf of its caller takes
  `iv_commit TYPE abap_bool DEFAULT abap_true`. The default keeps the old
  behaviour: the method ends with `COMMIT WORK AND WAIT` - and so commits
  whatever the caller has open at that moment as well. With
  `iv_commit = abap_false` it neither commits nor rolls back: its writes join
  the caller's LUW, and the caller commits them once, together with its own
  changes.
- **On failure the method raises its exception.** With
  `iv_commit = abap_false` it never runs `ROLLBACK WORK` - whatever it wrote
  before the failure is still in the caller's LUW, and the caller decides,
  normally with `ROLLBACK WORK`. With `iv_commit = abap_true` it fails as it
  always did (the table below).
- **The caller must commit.** abap2UI5 runs `ROLLBACK WORK` before and after
  `main( )` of a stateless app, so what an app writes - itself, or through a
  method called with `iv_commit = abap_false` - is lost unless the app commits
  it in the same roundtrip.

In this addon:

| Where | Commits | On failure |
|---|---|---|
| Library methods | none - no public method of this addon writes to the database (`release_lock( )` of `z2ui5_cl_asc_app_maint` only releases the lock) | - |
| **Save** in `z2ui5_cl_asc_app_maint` - its own app | always: the rows, the deletions and the transport entries with one `COMMIT WORK AND WAIT` (ui-toolkit's `add_data_to_tranport( )` called with `iv_commit = abap_false`) | `ROLLBACK WORK` of all of it and a message, see [Saving, transport and locking](#saving-transport-and-locking) |
| **Transport all entries** in `z2ui5_cl_asc_app_maint` - its own app | always: `add_data_to_tranport( )` with its default `iv_commit = abap_true`, in a roundtrip that writes nothing else | a message toast, nothing committed |
| Layout settings (ui-toolkit's layout popup) | Save and Delete of a layout, the popup's own app | see ui-toolkit |

An app that embeds the maintenance (`mo_parent_view`, as `z2ui5_cl_asc_app_cluster`
does) runs it inside its own `main( )`: the maintenance commits only in the
roundtrips of its own **Save** and **Transport** buttons, and an embedder that
has changes of its own open in such a roundtrip has them committed with it.

## Security

The app writes to whatever table is passed in the URL parameter `table` and
carries no authorization check of its own. Before using it beyond a
development system, add your own authorization checks and restrict who may
run the app.

**That is a deliberate decision, not an open item.** abap2UI5 itself has no
central authorization hook either: the framework leaves the check to the app,
and this addon leaves it to the installation. Which check is the right one -
`S_TABU_NAM`, `S_TABU_DIS`, an authorization object of your own, or what ABAP
Cloud releases - depends on the system the addon runs in, so none is built in
and none is planned. Whoever opens the app to more people than its developers
adds the check that fits their system.

## Development

```bash
npm ci
npm run check           # all gates below, as in CI
npm run lint            # abaplint, v750 as written
npm run check:cloud     # abaplint as ABAP Cloud (released APIs)
npm run check:702       # a downported copy in build/702, abaplint 7.02 (the branch 702)
npm run check:abap2ui5  # abap2UI5-linter over apps and views
npm run rename          # namespace rename check
npm run site            # the GitHub Pages site (VitePress) into build/site
npm run site:dev        # the same with the VitePress dev server
```

## Contributing

Issues and pull requests are welcome - whether you're fixing bugs, adding new
functionality, or improving documentation. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT - see [LICENSE](LICENSE).
