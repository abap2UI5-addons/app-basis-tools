# app-basis-tools

[![abap2UI5-addons](https://img.shields.io/badge/abap2UI5--addons-app-1873b4)](https://github.com/abap2UI5-addons)
[![ABAP](https://img.shields.io/badge/ABAP-Cloud%20%7C%20Standard%20%E2%89%A5%207.02-blue)](#installation)
[![abap2UI5](https://img.shields.io/badge/requires-abap2UI5-blue)](https://github.com/abap2UI5/abap2UI5)
[![ui-toolkit](https://img.shields.io/badge/requires-ui--toolkit-blue)](https://github.com/abap2UI5-addons/ui-toolkit)
[![License](https://img.shields.io/github/license/abap2UI5-addons/app-basis-tools)](LICENSE)
<br>
[![CI](https://img.shields.io/github/actions/workflow/status/abap2UI5-addons/app-basis-tools/ci.yaml?branch=main&label=CI)](https://github.com/abap2UI5-addons/app-basis-tools/actions/workflows/ci.yaml)
[![7.02](https://img.shields.io/github/actions/workflow/status/abap2UI5-addons/app-basis-tools/ci-702.yaml?branch=main&label=7.02)](https://github.com/abap2UI5-addons/app-basis-tools/actions/workflows/ci-702.yaml)

**The admin tools of SAP GUI in your browser - no Eclipse or SAP GUI
installation needed.** The basis tools are a start page with one tile per
tool: display and maintain database tables, move tables to another system
as a file, record all entries of many tables on a transport request, the
application log (SLG1), transports of copies, background jobs (SM37), change documents, number
ranges (SNRO), lock entries (SM12), the documents of the Business
Document Service (OAOR), the tRFC and qRFC monitor (SM58, SMQ1, SMQ2),
IDocs (WE02), short dumps (ST22) and the approval inbox of the workflow
(SBWP). Each tool is an app of its own, can be
started alone and embedded into an app of yours, and asks an authorization
hook before it shows or changes anything; the start page shows only the tools
that work on the system and that the user may use.

For tables: choose a table and select its rows
with select-options and saved selection variants, then either look at them
(the classic SE16) or add, edit, copy and delete them (the classic SM30), with
value helps from check tables, fixed values and search helps and the changes
recorded on a transport request. Both export the rows as XLSX, CSV or JSON;
the maintenance imports such a file back. The table transfer moves whole
tables: any number of them into one package, and the package into another
system. For developers and admins who work
with customizing and Z tables, on ABAP Cloud as well as on Standard ABAP.

> app-basis-tools is the successor of
> [table-maintenance](https://github.com/abap2UI5-addons/legacy-table-maintenance),
> [se16n](https://github.com/abap2UI5-addons/legacy-se16n) and
> [table-content-loader](https://github.com/abap2UI5-addons/table-content-loader).
> Those stay as they are; every object here has a name of its own
> (`z2ui5_*_asc_*`), so it installs next to them - see
> [Switching](#switching-from-table-maintenance-se16n-or-table-content-loader).

> Part of [abap2UI5-addons](https://github.com/abap2UI5-addons) - addons and apps for [abap2UI5](https://github.com/abap2UI5/abap2UI5), installed with [abapGit](https://abapgit.org).

<img width="800" alt="Start page of the basis tools with one tile per tool" src="docs/img/start.png">

<table>
<tr>
<td align="center" valign="top" width="33%"><a href="#display-a-table"><img width="260" alt="Display Table: screenshot of the tool with demo data" src="docs/img/display.png"><br>Display Table</a></td>
<td align="center" valign="top" width="33%"><a href="#usage"><img width="260" alt="Maintain Table: screenshot of the tool with demo data" src="docs/img/maint.png"><br>Maintain Table</a></td>
<td align="center" valign="top" width="33%"><a href="#table-transfer"><img width="260" alt="Table Transfer: screenshot of the tool with demo data" src="docs/img/transfer.png"><br>Table Transfer</a></td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><a href="#mass-transport"><img width="260" alt="Mass Transport: screenshot of the tool with demo data" src="docs/img/mass_tr.png"><br>Mass Transport</a></td>
<td align="center" valign="top" width="33%"><a href="#application-log"><img width="260" alt="Application Log: screenshot of the tool with demo data" src="docs/img/log.png"><br>Application Log</a></td>
<td align="center" valign="top" width="33%"><a href="#transport-of-copies"><img width="260" alt="Transport of Copies: screenshot of the tool with demo data" src="docs/img/toc.png"><br>Transport of Copies</a></td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><a href="#background-jobs"><img width="260" alt="Background Jobs: screenshot of the tool with demo data" src="docs/img/job.png"><br>Background Jobs</a></td>
<td align="center" valign="top" width="33%"><a href="#change-documents"><img width="260" alt="Change Documents: screenshot of the tool with demo data" src="docs/img/chdoc.png"><br>Change Documents</a></td>
<td align="center" valign="top" width="33%"><a href="#number-ranges"><img width="260" alt="Number Ranges: screenshot of the tool with demo data" src="docs/img/numrange.png"><br>Number Ranges</a></td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><a href="#lock-entries"><img width="260" alt="Lock Entries: screenshot of the tool with demo data" src="docs/img/lock.png"><br>Lock Entries</a></td>
<td align="center" valign="top" width="33%"><a href="#business-documents"><img width="260" alt="Business Documents: screenshot of the tool with demo data" src="docs/img/bds.png"><br>Business Documents</a></td>
<td align="center" valign="top" width="33%"><a href="#trfc-and-qrfc-monitor"><img width="260" alt="tRFC and qRFC: screenshot of the tool with demo data" src="docs/img/rfc.png"><br>tRFC and qRFC</a></td>
</tr>
<tr>
<td align="center" valign="top" width="33%"><a href="#idocs"><img width="260" alt="IDocs: screenshot of the tool with demo data" src="docs/img/idoc.png"><br>IDocs</a></td>
<td align="center" valign="top" width="33%"><a href="#short-dumps"><img width="260" alt="Short Dumps: screenshot of the tool with demo data" src="docs/img/dump.png"><br>Short Dumps</a></td>
<td align="center" valign="top" width="33%"><a href="#approval-inbox"><img width="260" alt="Approval Inbox: screenshot of the tool with demo data" src="docs/img/inbox.png"><br>Approval Inbox</a></td>
</tr>
</table>

The screenshots on this page are rendered headless with demo data - the app
classes on a transpiled runtime, not a system; see
[CONTRIBUTING.md](CONTRIBUTING.md#screenshots).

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
- **Moving tables** - the table transfer (`z2ui5_cl_asc_app_transfer`)
  exports the tables you name or match with a pattern (`/ABC/TAB*`) into one
  package and imports a package into
  another system, with a test run, a backup and a confirmation in between -
  see [Table transfer](#table-transfer).
- **Transporting whole tables** - the mass transport
  (`z2ui5_cl_asc_app_mass_tr`) records all entries of the tables you name or
  match with a pattern (`/ABC/TAB*`) on one transport request, after a test
  run - see [Mass transport](#mass-transport).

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

**Start** - the start page has a tile for each tool:

```
?app_start=z2ui5_cl_asc_app_start
```

| Tool | Start | What it does | Runs on |
|---|---|---|---|
| Display Table | `?app_start=z2ui5_cl_asc_app_select` | the selection, then the rows (at most 100 shown, 10,000 exported) with a layout of your own | Standard, Cloud |
| Maintain Table | `?app_start=z2ui5_cl_asc_app_maint` | the selection, then the maintenance of its rows | Standard, Cloud |
| Table Transfer | `?app_start=z2ui5_cl_asc_app_transfer` | export any number of tables into a package, import a package into the logon client - see [Table transfer](#table-transfer) | Standard, Cloud |
| Mass Transport | `?app_start=z2ui5_cl_asc_app_mass_tr` | all entries of many tables on one transport request, after a test run - see [Mass transport](#mass-transport) | Standard |
| Application Log | `?app_start=z2ui5_cl_asc_app_log` | the logs of an object, subobject, external number, user and time span; a log chosen shows its messages (SLG1); the mode Condensed lists each distinct message of all logs found once, with its category and count | Standard, Cloud |
| Transport of Copies | `?app_start=z2ui5_cl_asc_app_toc` | create, release and import a transport of copies of a request, one or many at once | Standard |
| Background Jobs | `?app_start=z2ui5_cl_asc_app_job` | the jobs of a name, user, status and time span, the job log of one, cancel a job, schedule a report (SM37); on ABAP Cloud the application jobs you scheduled through the job popup, with their status | Standard, Cloud |
| Change Documents | `?app_start=z2ui5_cl_asc_app_chdoc` | the changes of an object of a change document object class: user, time, transaction, table, field, old and new value | Standard, Cloud |
| Number Ranges | `?app_start=z2ui5_cl_asc_app_numrange` | the intervals of number range objects with their limits, the current number and how much is used (SNRO / SNUM) | Standard |
| Lock Entries | `?app_start=z2ui5_cl_asc_app_lock` | the lock entries of a lock object, user, client and argument; delete the selected ones (SM12) | Standard |
| Business Documents | `?app_start=z2ui5_cl_asc_app_bds` | the documents of an object of a BDS class: show an image, download any file, delete the selected ones (OAOR) | Standard |
| tRFC and qRFC | `?app_start=z2ui5_cl_asc_app_rfc` | the tRFC calls that are not through, the outbound and the inbound qRFC queues with status and number of entries (SM58, SMQ1, SMQ2) - read-only | Standard |
| IDocs | `?app_start=z2ui5_cl_asc_app_idoc` | the IDocs of a number, status, direction, message type, partner and date; an IDoc chosen shows its status records (WE02 / WE05) - read-only | Standard |
| Short Dumps | `?app_start=z2ui5_cl_asc_app_dump` | the short dumps of a date range and user with runtime error and program (the list of ST22) - read-only | Standard |
| Approval Inbox | `?app_start=z2ui5_cl_asc_app_inbox` | your work items of the workflow with description, container and attached objects; decide, complete, reserve, put back, forward (SBWP) | Standard |

A tool that does not run on ABAP Cloud has no tile there, and says so when it
is started by URL. Each package of `src` is one tool - see [Tools](#tools).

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

The old apps stay unchanged and can stay installed. app-basis-tools has
names of its own and builds on ui-toolkit instead of layout-management and
popups, so install ui-toolkit first. Saved layouts and selection variants of
the old apps are not taken over - users save them again. Then replace the
names - in launchpad tiles and `?app_start=` links too:

| Before | app-basis-tools |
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

- **Saved layouts and selection variants are not taken over.** They lived
  in the tables of layout-management and range-filter, and
  app-basis-tools keeps its own in ui-toolkit's tables (`z2ui5_utk1` -
  `z2ui5_utk3`): users save them again in the new apps.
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

<img width="800" alt="Maintain Table: the entries of a table with search, layout, export, import, add and save" src="docs/img/maint.png">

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
- **Expert mode.** The menu of the footer switches it on and off (Standard
  ABAP only, not in read-only mode). While it is on, a warning stands above
  the table and the save ignores the client settings (SCC4) for every
  table: a client with *no changes allowed* saves all the same, and with
  *automatic recording* **No Transport** is accepted. It stays on for the
  session, also when another table is chosen.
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

<img width="800" alt="Maintain Table: the popup to edit an entry, over the list of the entries" src="docs/img/edit.png">

### Display a table

The display starts with the selection - the table, a layout and a
select-option for every field - and shows the rows of it:

<img width="800" alt="Display Table: the selection with a select-option for every field of the table" src="docs/img/select.png">

<img width="800" alt="Display Table: the rows of the selection with Refresh and Export" src="docs/img/display.png">

### Several tables on one page

<img width="800" alt="View cluster: a tab per table with its number of entries and the maintenance of the selected table" src="docs/img/cluster.png">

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
rows as XLSX, CSV or JSON:

- the display exports the rows of the selection, up to 10,000, in the
  columns and the order of the layout;
- the maintenance exports the rows as shown - the search applied, changes
  not saved yet included - with the columns of the layout first, in its
  order, and then every other field of the table but the client. The file
  is what **Import** reads back, and an import writes every field of a row:
  a column the layout hides came back empty and overwrote the value in the
  table, as long as the file left it out.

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

## Table transfer

`z2ui5_cl_asc_app_transfer` moves the rows of database tables from one system
into another, as a file. It is a tool for experts: it reads and writes the
database directly, without the checks of a maintenance dialog, and it takes
any table name. What it may do to which table is decided by the
[authorization hook](#authorization).

<img width="800" alt="Table Transfer: the tables of an export, checked, with their number of rows and status" src="docs/img/transfer.png">

**Export.** Type the tables, one per line - `ZTABLE`, or
`ZTABLE WHERE LAND1 = 'DE'` for a part of the rows (a condition with `SELECT`
in it is refused: a subquery would read tables nobody was asked about).
**Check** lists each table with its number of rows; **Export** writes them
into one package and the browser saves it as
`transfer_<system>_<client>_<time>.zip`. A table with more rows than the limit
(100,000 by default, empty for none) stops the export - everything is read
into memory and sent to the browser in one piece.

**Patterns.** Instead of a long list, a line can be a pattern, as in the
[mass transport](#mass-transport): `/ABC/TAB*` stands for every transparent
table (`DD02L-TABCLASS` = `TRANSP`) whose name matches (`*` any characters,
`+` one), and `-ZTAB_LOG` or `-ZTAB_T*` leaves tables out again. **Check**
lists the tables a pattern stands for, each with its rows and its status,
before anything is exported - the hook is asked for every one of them, and
one table that cannot be exported stops the export until it is left out. A
condition behind a pattern (`ZTAB* WHERE SPRAS = 'E'`) is read with for every
table of it; a table named on a line of its own keeps its own condition. A
pattern no table matches is listed as such, and all patterns together take
1,000 tables at most. Patterns read the dictionary, so they need Standard
ABAP.

**Variants.** **Save Variant** keeps the tables typed as a selection variant
of ui-toolkit - the same popups and the same store as the select-options of
the display: a name, a description, for you or for every user, optionally the
default. **Load Variant** puts the lines of a variant back into the field, so
a set of tables is put together once and exported again and again. A variant
holds the lines as typed, the `WHERE` conditions and the patterns included -
a pattern is resolved again at every export, so a table added since is part
of it; it belongs to the system it was saved in.

**The package** is a ZIP archive with a `manifest.json` (the source system,
client and user, the time, and per table its fields and its number of rows)
and one text file per table: a header line with the field names, then a line
per row with the values separated by tabs, as ABAP converts them to text - a
date as `YYYYMMDD`, a packed number with a decimal point, a raw field in hex,
never through a conversion exit. An empty value is `~e`; a tilde, tab or line
break inside a value is written `~~`, `~t`, `~n`, `~r`. The client column is
not part of it: an import writes into the logon client.

**Import.** Upload a package. Every table of it is tested at once and shown
with what an import would do - rows new, changed, deleted and unchanged - and
with what its fields differ in between the package and this system. Choose
per table:

| Mode | What is written |
|---|---|
| **Insert** (the default) | the rows whose key is not in the table (`INSERT`); every row that exists stays as it is - a row of the package whose key exists with other values is counted as *existing with other values* and left alone |
| **Update** | as before, and the rows whose key exists are overwritten with the values of the package (`MODIFY`) |
| **Replace** | as before, and the rows of the table that are not in the package are deleted - the table is then the one of the package. Not offered for a package that holds a part of the rows (`WHERE`) |

<img width="800" alt="Table Transfer: the tables of an uploaded package with their rows, the mode per table and the result of the test run" src="docs/img/transfer_import.png">

A change of the mode is tested again at once. **Import** then writes all
tables in one LUW - all of them, or none.

**What stands between a package and the database:**

- **The hook, per table.** `TABLE_IMPORT` is asked for every table, at the
  test run and again at the import. The default allows only a table of the
  customer - a name in `Z` or `Y`, or a name in a namespace whose table SAP
  did not deliver (`TADIR-SRCSYSTEM` is not `SAP`) - and only with the change
  authorization SM30 asks for: `S_TABU_DIS` or `S_TABU_NAM` with activity 02,
  and `S_TABU_CLI` for a cross-client table.
- **No productive client.** In a client with the role *productive*
  (`T000-CCCATEGORY` = `P`) nothing is imported, unless a class of yours
  allows `TABLE_IMPORT_PROD`.
- **The client settings (SCC4)**, as in SM30: with *no changes allowed* a
  client-dependent customizing table (delivery class C or G) is refused, with
  *automatic recording* it needs a transport request - **Transport Request**
  chooses one, and the keys of the rows written and deleted are recorded on
  it in the LUW of the import.
- **The fields are compared.** A key field that only one side has, or a field
  that is a key on one side only, stops the table. A field the package does
  not have is left as it is in a row that exists; a field the table does not
  have is not imported; a field of another type or length is converted value
  by value, and a value that does not fit (a text that would be cut, a text in
  a number) stops the table with its row and column. So does a file whose
  number of rows is not the one of the manifest, and a key the file carries
  twice.
- **A transport request.** On Standard ABAP **Import** asks for the request
  of **Transport Request** for every table, not only where the client
  settings do: the keys of all rows written and deleted are recorded on it
  in the LUW of the import, and when the request does not take them, nothing
  is imported. *Import without transport request* switches that off - not
  for a table the client settings record. A row of the package that is in
  the table already, unchanged, is not written and so not recorded - unless
  *Record unchanged rows* is switched on: then the keys of these rows go on
  the request as well, and it carries every row of the package (a hint under
  the package says so while the switch is on). Never the rows *Insert*
  skips: the table keeps other values for them.
- **A backup first.** **Download Backup** writes the tables of the package as
  they are in this system now into a package of their own
  (`backup_<system>_<client>_<time>.zip`) - importing that one with *Replace
  all* puts them back. Without it, **Import** asks for it; *Import without
  backup* switches that off.
- **Typed confirmation.** The import runs after you typed system and client
  (`DEV/100`) under the totals of the test run.
- **Locked, and compared again.** The import locks every table (`E_TABLE`, as
  the maintenance does, Standard ABAP only), reads it again, and stops when it
  would no longer do what the test run said - the rows changed in between.
  After the import the table buffer is reset.

Limits: a table is read whole into memory on both sides, and the package
uploaded is kept in the app's draft until it is removed - the tool is for
customizing and master data, not for document tables with millions of rows.
The import writes rows, nothing else: no change documents, no number ranges,
no check against check tables or foreign keys, and no conversion of values
between two different structures beyond the type of a field. ABAP Cloud has
neither the lock nor the transport request nor the client settings to read.

## Mass transport

`z2ui5_cl_asc_app_mass_tr` (`src/10`) records all entries of many tables on
one transport request in one step - the successor of a SAP GUI report for
the mass transport, which wrote into a request fixed in its code whatever
was entered on its selection screen. Standard ABAP only: ABAP
Cloud records no table entries on a transport request, and the tool says so.

<img width="800" alt="Mass Transport: a selection with a pattern and the test run with the entries of each table" src="docs/img/mass_tr.png">

**Selection.** The tables, one per line (or separated by blanks, commas or
semicolons): `ZTABLE`, a pattern such as `/ABC/TAB*` (`*` any characters,
`+` one), and `-ZTABLE` or `-ZTAB_LOG*` to leave tables out. Only transparent
tables (`DD02L-TABCLASS` = `TRANSP`) are taken, at most 1,000 per selection;
a table named that is no transparent table is listed with the reason.

**Test Run** lists every table with its number of entries (of the logon
client for a client-dependent table), whether it is client-dependent, and
what stands in its way:

- **the hook, per table** - `TABLE_TRANSPORT`; the default asks the change
  authorization of SM30 (`S_TABU_DIS` or `S_TABU_NAM` with activity 02,
  `S_TABU_CLI` for a cross-client table), for a table of SAP as well;
- **the delivery class** - temporary data (L) is refused; application data
  (A) and the tables of SAP (S, W) are a warning;
- **the client settings (SCC4)**, as in the maintenance: for a client-dependent
  customizing table (delivery class C or G) neither *no changes allowed* nor
  *no transports allowed*.

**Record on Request** asks for the request in the popup of ui-toolkit (or
takes the one chosen with **Transport Request**; *No Transport* records
nothing), names the totals in a confirmation and then records per table the
object `R3TR TABU <table>` with the generic key `*` - `<client>*` for a
client-dependent table - on the task of the request
(`TR_APPEND_TO_COMM_OBJS_KEYS`, `TR_SORT_AND_COMPRESS_COMM`). The request
carries the tables as they are when it is released, and the import replaces
the entries of the target that the key covers. The tables recorded are the
ones of the test run, kept on the server; a selection changed since the test
run is tested again first, and nothing is recorded while one table cannot
be. All tables are recorded in one LUW - all of them, or none.

## Tools

Every tool is an app of its own in a package of its own, started alone with
`?app_start=` or embedded: an app of yours sets the public attribute
`mo_parent_view` to the node (normally the `sap.m.Page`) the tool renders
into before each `main( )`, and displays its view again when the tool sets
`mv_view_display` - the contract of `z2ui5_cl_asc_app_maint`, used by
`z2ui5_cl_asc_app_cluster`. Embedded, the tools use sap.m controls only, so
the root of your view needs no namespace of theirs. The utilities are those
of ui-toolkit (`z2ui5_cl_utk_util_context`), the popups, select-options and
selection variants too.

### Application Log

`z2ui5_cl_asc_app_log` (`src/03`).

<img width="800" alt="Application Log: the logs of a selection and the messages of the log chosen" src="docs/img/log.png">

Select-options with
selection variants for object, subobject, external number and user, and a
time span with a time on its first and on its last day; the list of log headers (`bal_search`). Choose a log and its
messages show below the list in ui-toolkit's message list
(`z2ui5_cl_utk_pop_log`, embedded) with a filter by type. Read-only.
`factory( i_object, i_subobject, i_id )` or the start parameters `object`,
`subobject`, `id` preset the selection and search at once. A chosen log
shows its own messages (read by its handle); the list shows the number of
messages of each log on Standard ABAP.
The mode **Condensed** works over the same selection: it reads the
messages of *every* log found (no cut at 500), and lists each distinct
message - message class, number, type, variables and text - once, with
its category (Error for E/A/X, Warning, Info, Success), how often it
occurs, in how many logs, and the first and the last of them. With
**Variables: Leave out** a message of a message class counts as the same
whatever its variables are (`HU 4711 is locked` and `HU 4712 is locked`
are one row, `HU &1 is locked`); filter the list by category or text and sort it by count,
category, text or message class, and **Export** saves the list as shown
as .xlsx with a last row for the total of the counts. Before it reads, it narrows the logs
down by transaction and program (several values with commas, `*` makes
a pattern, `A..B` an interval, a leading `!` excludes), problem class
(very important / important / less important / all - of the log, or with
**Class of: Each message** of every single message, where the utility
layer hands the class of a message over) and log mode (any /
dialog / batch / batch input) of the log header, and by the message types
checked - a log whose header counts no message of a type checked is not
read. The logs are read in packages (500 by default), the log memory is
freed after each. Transaction, program, problem class, log mode and the
counts come from `BALHDR` - Standard ABAP only; on ABAP Cloud those
fields are disabled and the message types are applied while condensing.
It takes the place of a SAP GUI report that condenses the messages of the
application log.

### Transport of Copies

`z2ui5_cl_asc_app_toc` (`src/04`).

<img width="800" alt="Transport of Copies: the requests of a selection with the actions create, release and import" src="docs/img/toc.png">

The abap2UI5
app of [abapToC](https://github.com/Kaszub09/abapToC) by Marcin Kaszuba
(MIT licence), ported from its fork
[abap2UI5-addons/fork-abapToC](https://github.com/abap2UI5-addons/fork-abapToC)
onto the utilities of ui-toolkit. The requests of a number, owner and text
(released ones, transports of copies and tasks on request); per row or for
the selected rows: **create** a transport of copies (`tr_create` of type T,
`tr_copy_objects`), **+ release** (`tr_release`), **+ import** into every
system of the target or transport group (`tr_get_target_systems`,
`tr_import` through the RFC destination of the same name as the system -
`SYSTEM` or `SYSTEM.CLIENT`, as abapToC requires them in SM59 - waiting up to
the seconds set for the request to reach the import queue). The import
status of a new transport of copies in its target systems comes with
`tr_check_status`. The description of the new request: `ToC <request>`, the
original one, or a custom text asked in a text popup
(`z2ui5_cl_utk_pop_textedit`), numbered `#n` if wished - the logic of
`z2ui5_cl_asc_toc_descr`, abapToC's `zcl_zabap_toc_description` with its
unit tests. Standard ABAP only.

### Background Jobs

`z2ui5_cl_asc_app_job` (`src/05`).

<img width="800" alt="Background Jobs: the jobs of a selection with their status and Cancel Job" src="docs/img/job.png">

Select-options for
job name and user, the status check boxes of SM37 and a time span of the
start; the jobs newest first with their status (`job_search`). Choose a job
for its job log (`job_get_log`, shown with `z2ui5_cl_utk_pop_log`).
**Cancel Job** on a job that waits or runs aborts or deletes it after a
confirmation (`job_cancel`); **Schedule Job** asks for a report and opens
ui-toolkit's job popup (`z2ui5_cl_utk_pop_job`: now or at a time, once or
periodically). On **ABAP Cloud** there is no released API that lists
application jobs, so the list is the jobs you scheduled through the job
popup (`z2ui5_cl_utk_pop_job=>history_read( )`), each with its current
status (`job_get_status`) and whether it is finished
(`job_status_is_final`), with **Refresh**, **Cancel Job**, **Forget** (the
entry of the list - the job is not touched) and **Schedule Job**, which
asks for a job template. The hook is asked again for every job cancelled
(`JOB_CANCEL`) and scheduled (`JOB_SCHEDULE`).

#### Job Finder (Standard ABAP)

In Background Jobs, enter the technical selection name (for example
`S_WERKS`) and a value in internal format (`1000`). Choose the date range
and statuses, then **Search**. Clear both inputs to return to the job list.

The finder checks the newest 500 jobs in the selection and shows one row per
matching ABAP step with report and variant. It reads each distinct report and
variant once per search. A parameter must match exactly. Select-options use
ABAP range semantics, including intervals, patterns and exclusions. Comparisons
are on strings, so use internal keys with leading zeros. Missing fields and
steps without a named variant do not match. The summary counts inaccessible
or unsupported variant steps separately.

Values come from RS_VARIANT_CONTENTS at search time (RSPARAMS width, trimmed).
Dynamic values depend on what the system resolves at that moment. This cannot
reconstruct historical executions. Full variant contents stay on the server.
The JOB_FIND authorization hook runs for the search and for each report.
This version needs ui-toolkit with job_steps and variant_read.

### Change Documents

`z2ui5_cl_asc_app_chdoc` (`src/06`).

<img width="800" alt="Change Documents: the changes of an object with user, time, table, field, old and new value" src="docs/img/chdoc.png">

Object class,
object id and time span; the changes newest first (`changdoc_read`) with
user, date, time, transaction, table, field, old and new value. Read-only.
`factory( i_objectclass, i_objectid )` or the start parameters
`objectclass` and `objectid` preset it.

### Number Ranges

`z2ui5_cl_asc_app_numrange` (`src/07`).

<img width="800" alt="Number Ranges: the intervals of number range objects with how much of each is used" src="docs/img/numrange.png">

Select-options
for the number range objects; their intervals (`numrange_get_intervals`):
subobject, interval, year, from, to, the current number, external, and how
much of a numeric interval is used (warning from 70 %, error from 90 %).
Read-only. Standard ABAP only.

### Lock Entries

`z2ui5_cl_asc_app_lock` (`src/08`).

<img width="800" alt="Lock Entries: the lock entries of a selection with Refresh and Delete Selected" src="docs/img/lock.png">

The SM12 app of
[lock-manager](https://github.com/abap2UI5-addons/lock-manager), ported:
lock object (table), user and client with suggestions, a filter on the lock
argument (a part of it, or a pattern with `*`), **Refresh** with the filter
of the last search, and **Delete Selected** after a confirmation. The
entries deleted come from the server-side copy of the last read - only the
positions of the selected rows come from the browser. Standard ABAP only.

### Business Documents

`z2ui5_cl_asc_app_bds` (`src/11`).

<img width="800" alt="Business Documents: the documents of an object with Open and Delete" src="docs/img/bds.png">

Transaction
OAOR: class name (with the classes of `BDS_LOCL` as suggestions), class
type (`OT`, `BO`, `CL`) and object key; without a key the objects of the
class that have documents are listed (`bds_list_keys`, at most 500) to
choose from. The documents of the object (`bds_list`) with file name,
description, MIME type, size and creation; **Open** shows an image below
the list and downloads any other file (`bds_read`), **Delete** removes the
selected ones after a confirmation (`bds_delete`). Every access goes
through the `bds_*` methods of ui-toolkit's `z2ui5_cl_utk_util_context`
(vendored from abap-util), which take a document id only as a document of
the object named. `factory( i_classname, i_classtype, i_object_key )` or
the start parameters `classname`, `classtype`, `object_key` preset it and
search at once. Standard ABAP only.

### tRFC and qRFC Monitor

`z2ui5_cl_asc_app_rfc` (`src/12`).

<img width="800" alt="tRFC and qRFC Monitor: the tRFC calls that are not through, with status and error" src="docs/img/rfc.png">

Three lists
to switch between: the transactional RFC calls that are not through
(SM58: recorded and not yet sent, or failed - `trfc_search` by
destination, function, status, user and date), the outbound queues (SMQ1,
`qrfc_out_get_overview`) and the inbound queues (SMQ2,
`qrfc_in_get_overview`) with status, number of entries and error text,
selected by queue, destination and status. Choose a row for all its
fields. Read-only: nothing is restarted, reprocessed or deleted. Standard
ABAP only.

### IDocs

`z2ui5_cl_asc_app_idoc` (`src/13`).

<img width="800" alt="IDocs: the IDocs of a selection and the status records of the IDoc chosen" src="docs/img/idoc.png">

WE02 / WE05:
select-options for IDoc number, status, direction (1 outbound, 2 inbound),
message type and partner (sender or receiver), and the creation date; the
control records newest first with status, partners and times
(`idoc_search`). Choose an IDoc for its status records, oldest first, each
with its message (`idoc_get_status`). Read-only. Standard ABAP only.

### Short Dumps

`z2ui5_cl_asc_app_dump` (`src/14`).

<img width="800" alt="Short Dumps: the short dumps of a date range with runtime error, program and user" src="docs/img/dump.png">

The list of ST22:
the dumps of a date range and user, of all clients, newest first, with
runtime error, program, user and application server (`dump_search`).
Choose one for the fields the list has of it - the long text of a dump
stays in ST22. Read-only. Standard ABAP only.

### Approval Inbox

`z2ui5_cl_asc_app_inbox` (`src/15`).

<img width="800" alt="Approval Inbox: the work items of the user and the detail of a user decision" src="docs/img/inbox.png">

The work items of
SAP Business Workflow in **your** inbox (`wf_get_worklist`), newest first.
Choose one for its description, the values of its container, the attached
objects and, for a user decision, its alternatives (`wf_get_detail`).
**Decide** with one of the alternatives and an optional note
(`wf_decide`) and **Complete** for an item that is no decision
(`wf_complete`) are confirmed first; **Reserve** / **Put Back**
(`wf_reserve`, `wf_release`) and **Forward** to a user (`wf_forward`) act
at once. After every action the inbox is read again; what the workflow
refuses is shown as its message. Before an action the item is looked up in
a fresh read of your worklist, and the hook is asked with the task of the
item (`INBOX_DECIDE`, `INBOX_RESERVE`, `INBOX_FORWARD`). The inbox of
another user is not offered. Standard ABAP only.

## Authorization

The tools ask a hook before they show or change anything: the interface
`z2ui5_if_asc_auth` (`src/00`) with an action per tool
(`z2ui5_if_asc_auth=>cs_action`) and `check_authorized( action, object )`.
A class of yours that implements it is found by its interface - as abap2UI5
finds its user exit and ui-toolkit its layout hook - and decides instead of
the default; only one such class may exist in a system.

The default `z2ui5_cl_asc_auth`:

| Action | Standard ABAP | ABAP Cloud |
|---|---|---|
| `TABLE_DISPLAY`, `TABLE_MAINTAIN` | the tool: allowed; a table: the display authorization of SE16 (`S_TABU_DIS`, `S_TABU_NAM`) - as before the hook | allowed for a plain table name |
| `TABLE_EXPORT` | the tool: allowed; a table: the display authorization of SE16 | allowed for a plain table name |
| `TABLE_IMPORT` | a table of the customer (`Z`, `Y`, or a namespace SAP did not deliver) with the change authorization of SM30: `S_TABU_DIS` or `S_TABU_NAM` with activity 02, and `S_TABU_CLI` for a cross-client table | allowed for a plain table name |
| `TABLE_IMPORT_PROD` | refused - nothing is imported into a productive client | never asked: the role of the client cannot be read |
| `TABLE_TRANSPORT` | the tool: may start `SE09`; a table: the change authorization of SM30 (`S_TABU_DIS` or `S_TABU_NAM` with activity 02, `S_TABU_CLI` for a cross-client table) - a table of SAP as well | refused - nothing is recorded on a request |
| `LOG_DISPLAY` | may start `SLG1` (`S_TCODE`) | allowed |
| `TOC_DISPLAY`, `TOC_CREATE` | may start `SE01` | refused - no transports of copies |
| `JOB_FIND` | `SM37` and `S_BTCH_ADM` with `BTCADMIN = Y` | unavailable |
| `JOB_DISPLAY` | may start `SM37` | allowed - the jobs the user scheduled through the job popup |
| `JOB_CANCEL` | `SM37` and `S_BTCH_JOB` with the job action `DELE` | allowed |
| `JOB_SCHEDULE` | may start `SM36` | allowed |
| `CHDOC_DISPLAY` | may start `SCDO` - the change document display RSSCD100 is a report without a transaction; SCDO, the transaction of the change document objects, exists on every release | allowed |
| `NUMRANGE_DISPLAY` | may start `SNRO` | refused |
| `LOCK_DISPLAY` | may start `SM12` | refused |
| `LOCK_DELETE` | `SM12` and `S_ADMI_FCD` = `ENQA`, the check of SM12 | refused |
| `BDS_DISPLAY`, `BDS_DELETE` | may start `OAOR` - the BDS checks `S_BDS_DS` on its own | refused |
| `RFC_DISPLAY` | may start `SM58` | refused |
| `IDOC_DISPLAY` | may start `WE02` | refused |
| `DUMP_DISPLAY` | may start `ST22` | refused |
| `INBOX_DISPLAY`, `INBOX_DECIDE`, `INBOX_RESERVE`, `INBOX_FORWARD` | may start `SBWP`; asked for the tool and again for each action with the task of the work item | refused |
| `INBOX_OTHER_USER` | refused - no tool offers the inbox of another user; the action is there for a class of yours | refused |

On ABAP Cloud there are no transaction codes: who may launch an app is
decided by the business catalog that offers it. The start page shows a tile
only where `z2ui5_cl_asc_auth=>check_available( )` is true - the tool runs on
the system and the hook allows it -, and every tool checks again on its own,
since it can be started by URL. Not covered by the default: the write
authorization of a table (`S_TABU_DIS` with activity 02) for the
maintenance, and the authorizations the transport, job and lock modules
check themselves. A class of yours adds what your system needs.

## Features

* A start page with a tile per tool, only the tools that run on the system
  and that the authorization hook allows (`z2ui5_cl_asc_app_start`)
* Application log, transports of copies, background jobs, change documents,
  number ranges, lock entries and business documents (OAOR) in the browser -
  see [Tools](#tools)
* Background jobs on ABAP Cloud too: the application jobs scheduled through
  the job popup with their status, cancel and schedule
* Interface monitor, read-only: tRFC and qRFC (SM58, SMQ1, SMQ2), IDocs with
  their status records (WE02) and short dumps (ST22)
* Approval inbox: decide, complete, reserve and forward your workflow items
  (`z2ui5_cl_asc_app_inbox`)
* An authorization hook with defaults by transaction (`z2ui5_if_asc_auth`,
  `z2ui5_cl_asc_auth`)
* Display the rows of any database table, with select-options, selection
  variants and layouts (`z2ui5_cl_asc_app_select`)
* Add, edit, copy and delete entries of any database table - all of them or
  the rows of a selection
* Export as XLSX, CSV or JSON; import into the maintenance
* Mass transport: all entries of the tables of a selection (`/ABC/TAB*`) on
  one transport request, with a test run (`z2ui5_cl_asc_app_mass_tr`)
* Table transfer: any number of tables - named or matched with a pattern
  (`/ABC/TAB*`) - as one package into another system, with a test run, a
  backup, a typed confirmation and three import modes
  (`z2ui5_cl_asc_app_transfer`)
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

The abap2UI5 addons (ui-toolkit, app-basis-tools and the others) share one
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
| Library methods | none. `z2ui5_cl_asc_transfer=>import_table( )` is the one public method of this addon that writes to the database: it neither commits nor rolls back, and has no `iv_commit` - its writes are always the caller's LUW (`release_lock( )` of `z2ui5_cl_asc_app_maint` only releases the lock) | it raises `z2ui5_cx_utk_util_error`; the caller rolls back |
| **Import** in `z2ui5_cl_asc_app_transfer` - its own app | always: every table of the package and the transport entries with one `COMMIT WORK AND WAIT` | `ROLLBACK WORK` of all tables and a message - nothing was imported |
| **Save** in `z2ui5_cl_asc_app_maint` - its own app | always: the rows, the deletions and the transport entries with one `COMMIT WORK AND WAIT` (ui-toolkit's `add_data_to_tranport( )` called with `iv_commit = abap_false`) | `ROLLBACK WORK` of all of it and a message, see [Saving, transport and locking](#saving-transport-and-locking) |
| **Transport all entries** in `z2ui5_cl_asc_app_maint` - its own app | always: `add_data_to_tranport( )` with its default `iv_commit = abap_true`, in a roundtrip that writes nothing else | a message toast, nothing committed |
| Layout settings (ui-toolkit's layout popup) | Save and Delete of a layout, the popup's own app | see ui-toolkit |

An app that embeds the maintenance (`mo_parent_view`, as `z2ui5_cl_asc_app_cluster`
does) runs it inside its own `main( )`: the maintenance commits only in the
roundtrips of its own **Save** and **Transport** buttons, and an embedder that
has changes of its own open in such a roundtrip has them committed with it.

## Security

The maintenance writes to whatever table is passed in the URL parameter
`table` once the authorization hook allows it, and the default allows every
table the user may display (see [Authorization](#authorization)). Before using
it beyond a development system, implement `z2ui5_if_asc_auth` with the checks
that fit your system - `S_TABU_DIS` with activity 02, `S_TABU_NAM`, an
authorization object of your own or what ABAP Cloud releases - and restrict
who may run the apps.

The table transfer exports every table the user may display, into a file
that leaves the system - and the default of the import (a table of the
customer, the change authorization of SM30, no productive client) is a
default, not a guarantee for your system. On ABAP Cloud the default allows
every plain table name. Decide in your `z2ui5_if_asc_auth` who may export and
import what: `TABLE_EXPORT`, `TABLE_IMPORT` and `TABLE_IMPORT_PROD`.

The mass transport puts every entry of a table on a request, and the import
of the request replaces the entries in the target system - its default
(`SE09`, the change authorization of SM30) does not ask which tables may
travel. Decide in your `z2ui5_if_asc_auth` who may record which tables:
`TABLE_TRANSPORT`.

## Development

```bash
npm ci
npm run check           # the gates below up to rename (CI also runs unit)
npm run lint            # abaplint, v750 as written
npm run check:cloud     # abaplint as ABAP Cloud (released APIs)
npm run check:702       # a downported copy in build/702, abaplint 7.02 (the branch 702)
npm run check:abap2ui5  # abap2UI5-linter over apps and views
npm run rename          # namespace rename check
npm run unit            # the ABAP Unit tests on the transpiled runtime (CI: unit)
npm run screenshots     # the screenshots of this page, docs/img (after npm run unit)
```

## Contributing

Issues and pull requests are welcome - whether you're fixing bugs, adding new
functionality, or improving documentation. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT - see [LICENSE](LICENSE).

The transport of copies tool is a port of
[abapToC](https://github.com/Kaszub09/abapToC), Copyright (c) 2023 Marcin
Kaszuba, MIT licence, by way of its fork
[abap2UI5-addons/fork-abapToC](https://github.com/abap2UI5-addons/fork-abapToC).
