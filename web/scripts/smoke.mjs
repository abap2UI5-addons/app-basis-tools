import { chromium } from "playwright";
import { serve } from "./serve.mjs";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const server = process.env.DEMO_URL ? null : await serve(0);
const url = process.env.DEMO_URL || "http://127.0.0.1:" + server.address().port + "/app-basis-tools/";
const browser = await chromium.launch();
const failures = [];
const chooseRequest = async (page) => {
  await page.locator(".sapMDialog .sapMRb").first().click();
  await page.locator(".sapMDialog").getByText("Select", { exact: true }).click();
};
const tests = {
  "Display Table": ["Go", "=Demo Plant North"],
  "Maintain Table": [
    "D003",
    "=Edit",
    async (page) => {
      await page.locator(".sapMDialog input[value='Riverton']").fill("Harbour");
    },
    "OK",
    "=Harbour",
    "Save",
    chooseRequest,
    "=Data was saved",
    "Refresh",
    "=Harbour",
  ],
  "Table Transfer": [
    "Check",
    "=ZDEMO_SHIP_COND",
    async (page) => {
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.locator(".sapMBtn").getByText("Export", { exact: true }).click(),
      ]);
      assert.match(download.suggestedFilename(), /\.zip$/i);
      await page.locator(".sapMITBFilter", { hasText: "Import" }).click();
      await page.getByText("Upload Package", { exact: true }).click();
      const bytes = await readFile(await download.path());
      await page.locator(".sapMDialog input[type=file]").setInputFiles({
        name: "sample.zip",
        mimeType: "application/zip",
        buffer: bytes,
      });
      await page.locator(".sapMDialog .sapMBtnEmphasized").click();
    },
    "Test Run",
    "=ZDEMO_PLANT_T",
  ],
  "Mass Transport": [
    "Test Run",
    "=ZDEMO_SHIP_COND",
    "Transport Request",
    chooseRequest,
    "=Transport Request DEVK900123",
    "Record on Request",
    "Record",
    "=3 tables recorded on request",
  ],
  "Application Log": ["ORDER-IMPORT-2026-03-12", "=126 orders created"],
  "Transport of Copies": [
    "Search",
    "=DEVK900123",
    async (page) => page.locator('[title="Create + Release + Import ToC"]').first().click(),
    "=Imported (rc=0)",
  ],
  "Background Jobs": ["Search", "ZDEMO_BILLING", "=missing price for item 20"],
  Schedule: [
    "Schedule Job",
    async (page) => {
      await page.locator(".sapMDialog input:visible").first().fill("ZDEMO_RUN");
    },
    "Continue",
    "Schedule",
    "Search",
    "=ZDEMO_RUN",
  ],
  "Change Documents": ["=DELIVERY_BLOCK"],
  "Number Ranges": ["Search", "=ZDEMO_ORD"],
  "Lock Entries": [
    "Search",
    "=1004500001234",
    async (page) => {
      await page.locator(".sapMListTblRow", { hasText: "1004500001234" }).locator(".sapMCb").click();
    },
    "Delete Selected",
    "Delete",
    async (page) => {
      await page.getByText("1004500001234", { exact: true }).waitFor({ state: "hidden" });
      await page.getByText("1004500001236", { exact: true }).waitFor();
    },
  ],
  "Business Documents": [
    "=delivery_label.png",
    "Open",
    async (page) => {
      await page.locator('img[src^="data:image/png"]').first().waitFor();
    },
  ],
  "tRFC and qRFC": [
    "Search",
    "=CPICERR",
    "qRFC Out",
    "Search",
    "=ZDEMO_ORDER_0001",
    "qRFC In",
    "Search",
    "=ZDEMO_CONFIRMATION",
  ],
  IDocs: ["Search", "0000000000812041", "=not maintained for plant D001"],
  "Short Dumps": ["Search", "=MESSAGE_TYPE_X"],
  "Approval Inbox": [
    "Release purchase requisition 0010004711 (demo)",
    "=1280.00 EUR",
    "Reserve",
    "=Work item reserved",
    "Release",
    "Decide",
    async (page) => page.locator(".sapMDialog").getByText("Decide", { exact: true }).click(),
    "=Decision made",
  ],
  "Multi-table view": ["=Demo Plant North", "ZDEMO_SHIP_COND", "=Express"],
};

async function test(name) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => failures.push(name + ": " + e.message));
  page.on("request", (r) => {
    if (r.method() === "POST") failures.push("Unexpected network POST " + r.url());
  });
  const click = (text) => page.getByText(text, { exact: true }).first().click();
  try {
    await page.goto(name === "Multi-table view" ? new URL("?tool=cluster", url).href : url, {
      waitUntil: "domcontentloaded",
    });
    await page.getByText("Reset demo", { exact: true }).waitFor({ timeout: 60000 });
    if (name !== "Multi-table view") {
      await page
        .locator(".sapMGT")
        .filter({ hasText: name === "Schedule" ? "Background Jobs" : name })
        .first()
        .click({ timeout: 45000 });
      await page.locator(".sapMGT:visible").first().waitFor({ state: "hidden" });
    }
    for (const step of tests[name]) {
      if (typeof step === "function") await step(page);
      else if (step.startsWith("=")) await page.getByText(step.slice(1)).first().waitFor();
      else await click(step);
    }
    console.log("PASS", name);
  } catch (e) {
    failures.push(name);
    console.error(
      name,
      e.message.slice(0, 350),
      (await page.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 850),
    );
  } finally {
    await page.close();
  }
}

const queue = Object.keys(tests).filter((name) => !process.env.ONLY || name.match(process.env.ONLY));
async function worker() {
  while (queue.length) await test(queue.shift());
}
try {
  assert.ok(queue.length);
  await Promise.all([worker(), worker()]);
  assert.deepEqual(failures, []);
  console.log(url, "browser demo passed");
} finally {
  await browser.close();
  server?.close();
}
