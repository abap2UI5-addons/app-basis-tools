---
layout: home

hero:
  name: "System Cockpit"
  text: "SAP GUI admin tools in the browser - tables, table transfer, mass transport, application log, transports of copies, jobs, change documents, number ranges, locks, business documents, tRFC/qRFC, IDocs, short dumps and the approval inbox."
  image:
    src: /logo.svg
    alt: abap2UI5 addons
  actions:
    - theme: brand
      text: Get started
      link: /guide
    - theme: alt
      text: GitHub
      link: https://github.com/abap2UI5-addons/app-system-cockpit
    - theme: alt
      text: All addons
      link: https://abap2ui5-addons.github.io/

features:
  - title: "A start page with a tile per tool - only the tools that run on the system and that the user may use"
  - title: "Application log (SLG1) with the messages of a log, or the messages of all logs condensed with their count, on ABAP Cloud too"
  - title: "Transports of copies: create, release and import with one click (a port of abapToC)"
  - title: "Background jobs (SM37) with their job logs, change documents, number ranges (SNRO), lock entries (SM12) and business documents (OAOR)"
  - title: "Background jobs on ABAP Cloud: the application jobs scheduled through the job popup, with status, cancel and schedule"
  - title: "Interface monitor, read-only: tRFC and qRFC (SM58, SMQ1, SMQ2), IDocs with their status records (WE02), short dumps (ST22)"
  - title: "Approval inbox (SBWP): decide, complete, reserve and forward your workflow items"
  - title: "An authorization hook, z2ui5_if_asc_auth, with defaults by transaction"
  - title: "Generic maintenance screen built from the table structure at runtime"
  - title: "Edit entries in a popup with value help from check tables, fixed values and search helps"
  - title: "Add, copy and delete entries, multi-edit mode for several rows"
  - title: "Record changes on a transport request"
  - title: "Select-options, selection variants and column layouts from ui-toolkit"
  - title: "Export as XLSX, CSV or JSON; import into the maintenance"
  - title: "Table transfer: any number of tables as one package into another system - with a test run, a backup and a typed confirmation"
  - title: "Mass transport: all entries of the tables of a selection (/ABC/TAB*) on one transport request, after a test run"
  - title: "Several tables on one page: the view cluster z2ui5_cl_asc_app_cluster, one transport for all"
  - title: "Embeddable into an app of your own through the public attributes of z2ui5_cl_asc_app_maint"
---

## What it does

The system cockpit brings admin tools of SAP GUI into the browser, each an app of its own that can be started alone or embedded into an app of yours: display and maintain tables, the application log, transports of copies, background jobs, change documents, number ranges, lock entries, business documents (OAOR), the tRFC and qRFC monitor, IDocs, short dumps and the approval inbox of the workflow. An authorization hook decides who may use which tool; the start page shows only the tools that work on the system.

For tables: choose a table and select its rows with select-options and saved selection variants, then display them (the classic SE16) or maintain them (the classic SM30): the maintenance lets you add, edit, copy and delete entries, with value helps from check tables, fixed values and search helps, and records the changes on a transport request. Both apps export the rows as XLSX, CSV or JSON; the maintenance imports such a file. The table transfer moves whole tables between systems: it exports the tables you name into one package and imports a package into the logon client, per table as insert, update or replacement. It reads the table's structure at runtime, so nothing has to be generated per table. It is for developers and admins who maintain customizing and Z tables, on ABAP Cloud as well as on Standard ABAP, including systems without SM30.

## Requirements

- abap2UI5
- Standard ABAP on SAP NetWeaver AS ABAP 7.50 or higher (branch main); 7.02 - 7.40: the branch 702, with abap2UI5 and ui-toolkit from their 702 branches
- ABAP Cloud: yes - the tables, the table transfer, the application log, the change documents and the background jobs (the application jobs scheduled through the job popup); the mass transport, transports of copies, number ranges, locks, business documents, the tRFC/qRFC monitor, IDocs, short dumps and the approval inbox need Standard ABAP
- abap2UI5-addons/ui-toolkit (select-options, layouts, value help, search help and transport request popup)

## Installation

With [abapGit](https://abapgit.org), from [the repository](https://github.com/abap2UI5-addons/app-system-cockpit):

- Install with abapGit in this order: abap2UI5, abap2UI5-addons/ui-toolkit, then this repository (branch main)
- Start the start page with ?app_start=z2ui5_cl_asc_app_start - a tile per tool; or the maintenance directly with ?app_start=z2ui5_cl_asc_app_maint&table=<TABLE_NAME> (without the parameter it opens the selection first)
- For several tables on one page start the view cluster: `?app_start=z2ui5_cl_asc_app_cluster&tables=<TABLE_1>,<TABLE_2>&title=<TITLE>`
- Every tool asks the authorization hook z2ui5_if_asc_auth; the default checks the start authorization of the matching transaction - implement the interface for the checks your system needs

The [Guide](/guide) has every step.

## A first app

```abap
?app_start=z2ui5_cl_asc_app_start
```

## Links

- [abap2UI5-addons/ui-toolkit](https://github.com/abap2UI5-addons/ui-toolkit)
- [The repository](https://github.com/abap2UI5-addons/app-system-cockpit) - issues and pull requests welcome
