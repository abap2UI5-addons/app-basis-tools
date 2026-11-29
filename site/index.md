---
layout: home

hero:
  name: "Table Cockpit"
  text: "Display, maintain, export and import table content, no SAP GUI needed."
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
  - title: "Generic maintenance screen built from the table structure at runtime"
  - title: "Edit entries in a popup with value help from check tables, fixed values and search helps"
  - title: "Add, copy and delete entries, multi-edit mode for several rows"
  - title: "Record changes on a transport request"
  - title: "Select-options, selection variants and column layouts from ui-toolkit"
  - title: "Export as XLSX, CSV or JSON; import into the maintenance"
  - title: "Several tables on one page: the view cluster z2ui5_cl_asc_app_cluster, one transport for all"
  - title: "Embeddable into an app of your own through the public attributes of z2ui5_cl_asc_app_maint"
---

## What it does

Choose a table and select its rows with select-options and saved selection variants, then display them (the classic SE16) or maintain them (the classic SM30): the maintenance lets you add, edit, copy and delete entries, with value helps from check tables, fixed values and search helps, and records the changes on a transport request. Both apps export the rows as XLSX, CSV or JSON; the maintenance imports such a file. It reads the table's structure at runtime, so nothing has to be generated per table. It is for developers and admins who maintain customizing and Z tables, on ABAP Cloud as well as on Standard ABAP, including systems without SM30.

## Requirements

- abap2UI5
- Standard ABAP on SAP NetWeaver AS ABAP 7.50 or higher
- ABAP Cloud: yes
- abap2UI5-addons/ui-toolkit (select-options, layouts, value help, search help and transport request popup)

## Installation

With [abapGit](https://abapgit.org), from [the repository](https://github.com/abap2UI5-addons/app-system-cockpit):

- Install with abapGit in this order: abap2UI5, abap2UI5-addons/ui-toolkit, then this repository (branch main)
- Start the start page with ?app_start=z2ui5_cl_asc_app_start - a tile to display and one to maintain a table; or the maintenance directly with ?app_start=z2ui5_cl_asc_app_maint&table=<TABLE_NAME> (without the parameter it opens the selection first)
- For several tables on one page start the view cluster: `?app_start=z2ui5_cl_asc_app_cluster&tables=<TABLE_1>,<TABLE_2>&title=<TITLE>`
- The app carries no authorization check of its own; add your own before using it beyond a development system

The [Guide](/guide) has every step.

## A first app

```abap
?app_start=z2ui5_cl_asc_app_start
```

## Links

- [abap2UI5-addons/ui-toolkit](https://github.com/abap2UI5-addons/ui-toolkit)
- [The repository](https://github.com/abap2UI5-addons/app-system-cockpit) - issues and pull requests welcome
