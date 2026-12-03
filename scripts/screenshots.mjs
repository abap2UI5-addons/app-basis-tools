#!/usr/bin/env node
/*
 * screenshots - renders the README screenshots of the tools without an SAP
 * system: the real app classes of src/, behind the real abap2UI5 frontend,
 * in a headless browser.
 *
 *   npm run unit          builds the transpiled runtime in .unit/ (once, and
 *                         again after a change in src/)
 *   npm run screenshots   writes docs/img/*.png
 *   npm run screenshots -- job idoc    only these
 *
 * How:
 *   1. `npm run unit` leaves abap2UI5, ui-toolkit and this repository
 *      transpiled to JavaScript in .unit/abap2UI5/node/output. abap2UI5's
 *      own dev server (node/srv/host.mjs, the entry of @abap2ui5/node-runtime)
 *      serves that output: the HTTP handler, the app classes, SQLite behind
 *      the database statements.
 *   2. The tools read SAP data through ui-toolkit's
 *      z2ui5_cl_utk_util_context, which has nothing to read there. For this
 *      run its static methods are replaced by the functions of
 *      scripts/screenshots-data.mjs, which return made-up demo rows. Nothing
 *      under src/ knows about it; the apps run their own main( ) and build
 *      their own views.
 *   3. Chromium (playwright) opens each tool by `?app_start=`, presses what
 *      a user would press (Search, a row), and the page is saved at twice
 *      the CSS resolution. UI5 comes from where the page asks for it - the
 *      OpenUI5 CDN the default bootstrap of abap2UI5 names
 *      (sdk.openui5.org), or UI5_SRC=<url of a sap-ui-core.js>.
 *
 * So a screenshot shows the view as the class builds it and UI5 renders it,
 * with demo data - it is not taken on a system, and it proves nothing about
 * the SAP calls behind the tools.
 *
 * Environment:
 *   UNIT_DIR   the work folder of npm run unit (default .unit)
 *   UI5_SRC    another sap-ui-core.js than the one the page names
 *   PORT       the port of the local server (default 3210)
 *   SCREENSHOT_DEBUG=1   a failed tool leaves build/screenshots/<name>.failed.png
 *   SCREENSHOT_WIDTH     the width of the page in CSS pixels (default 1280) -
 *                        360 to see how a list degrades on a phone
 *   SCREENSHOT_DIR       where the pictures go (default docs/img) - with
 *                        another width, a folder outside docs/ (build/ is
 *                        git-ignored)
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { CLIENT, NOW, STUBS, SYSTEM, USER, prepare } from "./screenshots-data.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WORK = path.resolve(ROOT, process.env.UNIT_DIR || ".unit");
const A2U = path.join(WORK, "abap2UI5");
const OUTPUT = path.join(A2U, "node", "output");
const OUT = path.resolve(ROOT, process.env.SCREENSHOT_DIR || path.join("docs", "img"));
const PORT = Number(process.env.PORT || 3210);
const BASE = `http://127.0.0.1:${PORT}`;
const WIDTH = Number(process.env.SCREENSHOT_WIDTH || 1280);

function fail(message) {
  console.error(`screenshots: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(path.join(OUTPUT, "project", "z2ui5_cl_asc_app_start.clas.mjs"))) {
  fail(`no transpiled runtime in ${path.relative(ROOT, OUTPUT)} - run "npm run unit" first`);
}

// the clock of the server: the screenshots are "taken" at NOW, so that a
// regenerated image differs only where a view changed. Shifted, not frozen -
// the runtime measures time
{
  const RealDate = Date;
  const shift = RealDate.parse(NOW) - RealDate.now();
  class ShiftedDate extends RealDate {
    constructor(...args) {
      if (args.length === 0) super(RealDate.now() + shift);
      else super(...args);
    }
    static now() {
      return RealDate.now() + shift;
    }
  }
  globalThis.Date = ShiftedDate;
  process.env.TZ = "UTC";
}

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  fail(`playwright is not installed - "npm ci" brings it with @abap2ui5/linter-render`);
}

const load = (file) => import(pathToFileURL(path.join(A2U, "node", file)).href);
const { serve } = await load("srv/host.mjs");
const abap = globalThis.abap;

/** copies a plain JavaScript value into an ABAP value of the runtime */
function fill(target, value) {
  if (Array.isArray(value)) {
    for (const item of value) {
      const row = target.getRowType().clone();
      fill(row, item);
      target.append(row);
    }
  } else if (value !== null && typeof value === "object") {
    const fields = target.get();
    for (const [name, v] of Object.entries(value)) {
      if (!(name in fields)) fail(`demo data: no component "${name}"`);
      fill(fields[name], v);
    }
  } else {
    target.set(value);
  }
}

// The demo data instead of the SAP calls. A stub returns a value of the type
// the method it replaces returns: the transpiled method starts with
// `let result = <its initial returning value>;` - either a literal of the
// runtime, or a type factory local to the class module. For a factory, the
// public type of the class that is built by the same factory is cloned.
const context = abap.Classes["Z2UI5_CL_UTK_UTIL_CONTEXT"];
if (!context) fail("z2ui5_cl_utk_util_context is not in the transpiled runtime");
const contextSource = fs.readFileSync(path.join(OUTPUT, "project", "z2ui5_cl_utk_util_context.clas.mjs"), "utf8");

function returningValue(name, method) {
  const expression = /let result = ([^;]+);/.exec(method.toString())?.[1];
  if (!expression) fail(`${name}: no returning value found in the transpiled method`);
  if (expression.startsWith("new abap.types.") || expression.startsWith("abap.types.")) {
    return new Function("abap", `return ${expression};`)(abap);
  }
  const type = Object.keys(context).find((key) => contextSource.includes(`z2ui5_cl_utk_util_context.${key} = ${expression};`));
  if (!type) fail(`${name}: no public type of z2ui5_cl_utk_util_context is built by ${expression}`);
  return context[type];
}

for (const [name, stub] of Object.entries(STUBS)) {
  const original = context[name];
  if (typeof original !== "function") fail(`z2ui5_cl_utk_util_context has no static method ${name}`);
  const template = returningValue(name, original);
  context[name] = async (input) => {
    const result = template.clone();
    fill(result, await stub(input));
    return result;
  };
}

// a gap of the runtime, not demo data: cl_abap_elemdescr->get_ddic_object is
// not implemented in open-abap-core (an assert), and ui-toolkit's layout
// manager asks it for the conversion exit of every column. Answered as a
// field without one, which is what the method returns for such a field
const layout = abap.Classes["Z2UI5_CL_UTK_LAYO_MANAGER"];
if (typeof layout?.get_conversion_exit !== "function") fail("z2ui5_cl_utk_layo_manager has no static method get_conversion_exit");
layout.get_conversion_exit = async (input) => input.layout.clone();

// and the lock of the maintenance: the util's lock_call_function( ) calls
// ENQUEUE_E_TABLE / DEQUEUE_E_TABLE, which do not exist here, and without
// the lock a row opens read-only. Nobody else holds a lock in this runtime,
// so both are granted. Not one of STUBS: the method answers through its
// EXPORTING parameters (subrc, result, message), not a returning value
if (typeof context.lock_call_function !== "function") fail("z2ui5_cl_utk_util_context has no static method lock_call_function");
context.lock_call_function = async (input) => {
  input.subrc?.set(0);
  input.result?.set("X");
  input.message?.set("");
};

abap.builtin.sy.get().uname.set(USER);
abap.builtin.sy.get().sysid.set(SYSTEM);
abap.builtin.sy.get().mandt.set(CLIENT);

const server = await serve({ port: PORT, host: "127.0.0.1" });
await prepare({ abap });

/* ------------------------------------------------------------------ */

/**
 * The browser of the installed playwright, or - where that one was never
 * downloaded - a Chromium of the machine, as the render gate of the
 * abap2UI5 linter looks for it.
 */
async function launch() {
  try {
    return await chromium.launch();
  } catch (e) {
    for (const exe of [process.env.CHROMIUM_BIN, "/opt/pw-browsers/chromium", "/usr/bin/chromium", "/usr/bin/chromium-browser"]) {
      if (!exe || !fs.existsSync(exe)) continue;
      const file = fs.statSync(exe).isDirectory() ? path.join(exe, "chrome") : exe;
      if (fs.existsSync(file)) return chromium.launch({ executablePath: file });
    }
    fail(`no browser - run "npx playwright install chromium" (${e.message.split("\n")[0]})`);
  }
}

const settle = async (page) => {
  // not fatal: after a download (transfer_import) the page now and then
  // never reports the network as idle although the roundtrip is through -
  // what decides is the busy indicator below
  await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  await page.waitForFunction(() => {
    const core = window.sap?.ui?.getCore?.();
    if (!core || !document.querySelector(".sapMPage, .sapMDialog")) return false;
    const busy = [...document.querySelectorAll(".sapUiLocalBusyIndicator, #sapUiBusyIndicator")];
    // shown: laid out, with a size and not transparent. OpenUI5 1.71 keeps
    // the closed global indicator in the page - visible by its style, but
    // 0 x 0 and its animation at opacity 0
    const shown = (el) => {
      const box = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return el.offsetParent !== null && box.width > 0 && box.height > 0 && style.visibility !== "hidden" && style.opacity !== "0";
    };
    return !busy.some(shown);
  });
  await page.waitForTimeout(500);
};

/** helpers a tool's steps get */
function actions(page) {
  const a = {
    page,
    settle: () => settle(page),
    /** presses the button with this text */
    async press(text, nth = 0) {
      await page.locator(".sapMBtn", { hasText: new RegExp(`^\\s*${text}\\s*$`) }).nth(nth).click();
      await settle(page);
    },
    /** presses the row of a sap.m.Table that holds this text */
    async row(text) {
      await page.locator(".sapMListTblRow, .sapMLIB", { hasText: text }).first().click();
      await settle(page);
    },
    /** types into the input with this label or placeholder */
    async type(label, value) {
      const input = page.getByLabel(label).or(page.getByPlaceholder(label)).first();
      await input.fill(value);
      await input.press("Tab");
      await settle(page);
    },
  };
  return a;
}

const search = async (a) => a.press("Search");

const TOOLS = [
  { name: "start", app: "z2ui5_cl_asc_app_start" },
  {
    name: "select",
    app: "z2ui5_cl_asc_app_select",
    steps: async (a) => {
      await a.page.locator("input").first().fill("ZDEMO_PLANT");
      await a.press("Load");
    },
  },
  {
    name: "display",
    app: "z2ui5_cl_asc_app_select",
    steps: async (a) => {
      await a.page.locator("input").first().fill("ZDEMO_PLANT");
      await a.press("Load");
      await a.press("Go");
    },
  },
  { name: "maint", app: "z2ui5_cl_asc_app_maint", query: "table=ZDEMO_PLANT" },
  { name: "edit", app: "z2ui5_cl_asc_app_maint", query: "table=ZDEMO_PLANT", steps: async (a) => a.row("D003") },
  { name: "cluster", app: "z2ui5_cl_asc_app_cluster", query: "tables=ZDEMO_PLANT,ZDEMO_PLANT_T,ZDEMO_SHIP_COND&title=Demo%20Plants" },
  {
    name: "transfer",
    app: "z2ui5_cl_asc_app_transfer",
    steps: async (a) => {
      await a.page.locator("textarea").fill("ZDEMO_PLANT\nZDEMO_PLANT_T WHERE SPRAS = 'E'\nZDEMO_SHIP_COND");
      await a.press("Check");
    },
  },
  {
    // the import list: the package the Export tab downloads is uploaded
    // again - the same tables, so the test run finds every row unchanged
    name: "transfer_import",
    app: "z2ui5_cl_asc_app_transfer",
    steps: async (a) => {
      await a.page.locator("textarea").fill("ZDEMO_PLANT\nZDEMO_PLANT_T\nZDEMO_SHIP_COND");
      await a.press("Check");
      // the click alone, the page settles once the download has arrived
      const [download] = await Promise.all([
        a.page.waitForEvent("download"),
        a.page.locator(".sapMBtn", { hasText: /^\s*Export\s*$/ }).click(),
      ]);
      // under a name without the second of the run - the page shows the name
      const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "asc-screenshots-")), `transfer_${SYSTEM}_${CLIENT}_demo.zip`);
      await download.saveAs(file);
      await a.settle();
      await a.page.locator(".sapMITBFilter", { hasText: "Import" }).click();
      await a.settle();
      await a.press("Upload Package");
      await a.page.locator(".sapMDialog input[type=file]").setInputFiles(file);
      await a.settle();
      await a.page.locator(".sapMDialog .sapMBtnEmphasized").click();
      await a.settle();
      fs.rmSync(path.dirname(file), { recursive: true, force: true });
      await a.press("Test Run");
    },
  },
  {
    name: "mass_tr",
    app: "z2ui5_cl_asc_app_mass_tr",
    steps: async (a) => {
      await a.page.locator("textarea").fill("ZDEMO_*\n-ZDEMO_PLANT_T");
      await a.press("Test Run");
    },
  },
  { name: "log", app: "z2ui5_cl_asc_app_log", query: "object=ZDEMO_ORDER", steps: async (a) => a.row("ORDER-IMPORT-2026-03-12") },
  { name: "toc", app: "z2ui5_cl_asc_app_toc", steps: search },
  { name: "job", app: "z2ui5_cl_asc_app_job", steps: search },
  { name: "chdoc", app: "z2ui5_cl_asc_app_chdoc", query: "objectclass=ZDEMO_ORDER&objectid=4500001234" },
  { name: "numrange", app: "z2ui5_cl_asc_app_numrange", steps: search },
  { name: "lock", app: "z2ui5_cl_asc_app_lock", steps: search },
  { name: "bds", app: "z2ui5_cl_asc_app_bds", query: "classname=ZDEMO_ORDER&classtype=BO&object_key=4500001234" },
  { name: "rfc", app: "z2ui5_cl_asc_app_rfc", steps: search },
  { name: "idoc", app: "z2ui5_cl_asc_app_idoc", steps: async (a) => { await search(a); await a.row("0000000000812041"); } },
  { name: "dump", app: "z2ui5_cl_asc_app_dump", steps: search },
  { name: "inbox", app: "z2ui5_cl_asc_app_inbox", steps: async (a) => a.row("0010004711") },
];

const wanted = process.argv.slice(2);
const unknown = wanted.filter((w) => !TOOLS.some((t) => t.name === w));
if (unknown.length) fail(`no such screenshot: ${unknown.join(", ")} (there are: ${TOOLS.map((t) => t.name).join(", ")})`);

fs.mkdirSync(OUT, { recursive: true });
const browser = await launch();
const failed = [];

for (const tool of TOOLS) {
  if (wanted.length && !wanted.includes(tool.name)) continue;
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: 900 },
    deviceScaleFactor: 2,
    locale: "en-US",
    timezoneId: "UTC",
  });
  const page = await context.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push(String(e).split("\n")[0]));
  await page.clock.setFixedTime(new Date(NOW));
  if (process.env.UI5_SRC) {
    await page.route((url) => url.origin === BASE && url.pathname === "/", async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replace(/src="[^"]*sap-ui-core\.js"/, `src="${process.env.UI5_SRC}"`);
      await route.fulfill({ response, body });
    });
  }
  try {
    await page.goto(`${BASE}/?app_start=${tool.app}${tool.query ? `&${tool.query}` : ""}`);
    await settle(page);
    if (tool.steps) await tool.steps(actions(page));

    // a message toast goes by itself; no focus ring and no caret in the picture
    await page.waitForFunction(() => ![...document.querySelectorAll(".sapMMessageToast")].some((el) => el.offsetParent !== null || getComputedStyle(el).opacity !== "0"), null, { timeout: 15000 }).catch(() => {});
    await page.evaluate(() => document.activeElement?.blur?.());
    await page.mouse.move(0, 0);

    // the page as high as its content, so the picture ends where the tool does
    const height = await page.evaluate(() => {
      const dialog = document.querySelector(".sapMDialog");
      const section = document.querySelector(".sapMPage > section");
      if (!section) return 0;
      let bottom = 0;
      for (const el of section.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (r.width && r.height) bottom = Math.max(bottom, r.bottom + section.scrollTop);
      }
      const footer = document.querySelector(".sapMPage > footer");
      const total = Math.ceil(bottom + 16 + (footer ? footer.getBoundingClientRect().height : 0));
      return dialog ? Math.max(total, Math.ceil(dialog.getBoundingClientRect().height) + 80) : total;
    });
    await page.setViewportSize({ width: WIDTH, height: Math.min(Math.max(height, tool.minHeight || 360), tool.maxHeight || 1500) });
    await settle(page);

    const error = await page.evaluate(() => document.querySelector(".sapMMessagePage, #z2ui5-error, .sapMMessageBoxError")?.textContent || "");
    if (error) problems.push(`the page shows an error: ${error.trim().slice(0, 200)}`);
    if (problems.length) throw new Error(problems.join("; "));

    const file = path.join(OUT, `${tool.name}.png`);
    await page.screenshot({ path: file });
    console.log(`${path.relative(ROOT, file)}  ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
  } catch (e) {
    failed.push(tool.name);
    console.error(`FAILED ${tool.name}: ${e.message.split("\n")[0]}`);
    if (process.env.SCREENSHOT_DEBUG) {
      // what the page looked like, outside docs/img (build/ is git-ignored)
      const dir = path.join(ROOT, "build", "screenshots");
      fs.mkdirSync(dir, { recursive: true });
      await page.screenshot({ path: path.join(dir, `${tool.name}.failed.png`) }).catch(() => {});
    }
  }
  await context.close();
}

await browser.close();
server.close();
if (failed.length) fail(`not written: ${failed.join(", ")}`);
process.exit(0);
