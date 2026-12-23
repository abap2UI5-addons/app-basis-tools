# Basis Tools browser demo

[Open the launchpad](https://abap2ui5-addons.github.io/app-basis-tools/) and pick a tile, or use a direct link below. The launchpad keeps changes while you navigate between tools. Each link opens a fresh session.

| Tool | Try it |
| --- | --- |
| [Display Table](https://abap2ui5-addons.github.io/app-basis-tools/?tool=select) | Choose **Go** for all seven plants. Try a country filter or export the result. |
| [Maintain Table](https://abap2ui5-addons.github.io/app-basis-tools/?tool=maint) | Open D003, change the city, choose **OK**, then **Save** and select a demo transport request. |
| [Multi-table view](https://abap2ui5-addons.github.io/app-basis-tools/?tool=cluster) | Switch between plants, plant texts and shipping conditions. |
| [Table Transfer](https://abap2ui5-addons.github.io/app-basis-tools/?tool=transfer) | Choose **Check**, then **Export**. On the Import tab upload the ZIP you just created and choose **Test Run**. |
| [Mass Transport](https://abap2ui5-addons.github.io/app-basis-tools/?tool=mass_tr) | Run the test for `ZDEMO_*`, choose a transport request and record the three tables. |
| [Application Log](https://abap2ui5-addons.github.io/app-basis-tools/?tool=log) | Select an order import and inspect the errors for two locked materials. |
| [Transport of Copies](https://abap2ui5-addons.github.io/app-basis-tools/?tool=toc) | Search for requests and try **Create + Release + Import ToC** on DEVK900123. |
| [Background Jobs](https://abap2ui5-addons.github.io/app-basis-tools/?tool=job) | Search and open ZDEMO_BILLING. Schedule a sample report or cancel an active job. |
| [Change Documents](https://abap2ui5-addons.github.io/app-basis-tools/?tool=chdoc) | Check the delivery date change for ZDEMO_ORDER, object 4500001234. |
| [Number Ranges](https://abap2ui5-addons.github.io/app-basis-tools/?tool=numrange) | Search and compare how much of each interval has been used. |
| [Lock Entries](https://abap2ui5-addons.github.io/app-basis-tools/?tool=lock) | Search, select an entry, delete it and refresh the list. |
| [Business Documents](https://abap2ui5-addons.github.io/app-basis-tools/?tool=bds) | Preview the delivery label, download the text file or delete a document. |
| [tRFC and qRFC](https://abap2ui5-addons.github.io/app-basis-tools/?tool=rfc) | Search for failed calls, then explore the inbound and outbound queues. |
| [IDocs](https://abap2ui5-addons.github.io/app-basis-tools/?tool=idoc) | Search and open IDoc 0000000000812041 to see which material is missing. |
| [Short Dumps](https://abap2ui5-addons.github.io/app-basis-tools/?tool=dump) | Search for runtime errors and open MESSAGE_TYPE_X. |
| [Approval Inbox](https://abap2ui5-addons.github.io/app-basis-tools/?tool=inbox) | Open requisition 0010004711, reserve it and decide whether to release it. |

## What runs locally

The demo runs the transpiled Standard ABAP apps in your browser. OpenUI5 loads from its CDN.
The sample records come from [the screenshot fixtures](../scripts/screenshots-data.mjs).
The [browser adapter](app/demo.mjs) supplies simulated SAP services and a temporary SQLite database.
No jobs execute, no requests leave for a transport system and no business decisions reach SAP.
The data, authorization model and service responses are examples. Use sample files only.
Reloading clears changes in the tab. Files you downloaded remain on your device.

## Build and test

With Node.js 22 and Git, run these commands from `web/`.

```sh
npm ci
npm run build
npx playwright install chromium
npm test
npm run serve
```

Open [the local demo](http://127.0.0.1:8081/app-basis-tools/).
Set `DEMO_URL` to run the same browser test against a deployed site.
GitHub Actions deploys the tested build only from `main`.

Browser bootstrap and webpack configuration adapted from
[abap-business](https://github.com/abap-business/app-pp-shortage-monitor/tree/main/web)
and [app-pdf-form-editor](https://github.com/abap-documents/app-pdf-form-editor)
under the [MIT license](LICENSE).
