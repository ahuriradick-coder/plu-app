import puppeteer from "puppeteer";
import { CONFIG } from "./config.mjs";
import fs from "fs";

async function testPage(browser, pageConf, extraChecks) {
  const page = await browser.newPage();
  const errors = [];
  const warnings = [];
  const consoleMsgs = [];

  page.on("console", (msg) => {
    consoleMsgs.push({ type: msg.type(), text: msg.text() });
    if (msg.type() === "error") errors.push("Console: " + msg.text());
  });
  page.on("pageerror", (err) => errors.push("PageError: " + err.message));
  page.on("requestfailed", (req) => {
    const url = req.url();
    if (!url.includes("/api/")) warnings.push("ReqFailed: " + url + " - " + req.failure()?.errorText);
  });

  const start = Date.now();
  let loadTime = 0;
  let pageText = "";
  let finalUrl = "";

  try {
    await page.goto(CONFIG.FRONTEND + pageConf.path, {
      waitUntil: "networkidle2",
      timeout: CONFIG.TIMEOUTS.page
    });
    loadTime = Date.now() - start;
    // Wait for splash to clear AND content to render
    // Try up to 10s for one of the expected keywords to appear
    const expectArr = pageConf.expect || [];
    let waited = 0;
    while (waited < 10000) {
      const txt = await page.evaluate(() => document.body.innerText);
      if (expectArr.length === 0 || expectArr.some(kw => txt.includes(kw))) break;
      await new Promise(r => setTimeout(r, 500));
      waited += 500;
    }
    finalUrl = page.url();
    pageText = await page.evaluate(() => document.body.innerText);
  } catch (e) {
    errors.push("Nav failed: " + e.message);
  }

  const found = pageConf.expect.filter(kw => pageText.includes(kw));
  const missing = pageConf.expect.filter(kw => !pageText.includes(kw));

  const screenshotPath = "audit-screenshots/" + pageConf.name.replace(/[^a-z0-9]/gi, "_") + ".png";
  try {
    fs.mkdirSync("audit-screenshots", { recursive: true });
    await page.screenshot({ path: screenshotPath, fullPage: false });
  } catch {}

  await page.close();

  const pass = errors.length === 0 && missing.length === 0;
  return {
    name: pageConf.name,
    path: pageConf.path,
    finalUrl,
    loadTime,
    pass,
    found,
    missing,
    errors,
    warnings,
    consoleMsgs: consoleMsgs.slice(0, 5),
    screenshot: screenshotPath
  };
}

export async function runPageAudit(authenticated = false, cookieData = null) {
  console.log("\n=== PAGE AUDIT " + (authenticated ? "(AUTHENTICATED)" : "(PUBLIC)") + " ===");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    defaultViewport: { width: 1280, height: 800 }
  });

  const pagesToTest = authenticated ? CONFIG.AUTH_PAGES : CONFIG.PAGES;
  const results = [];

  for (const pageConf of pagesToTest) {
    const result = await testPage(browser, pageConf);
    results.push(result);
    const icon = result.pass ? "✓" : "✗";
    const color = result.pass ? "\x1b[32m" : "\x1b[31m";
    console.log(`  ${color}${icon}\x1b[0m ${pageConf.path.padEnd(25)} ${result.finalUrl !== CONFIG.FRONTEND + pageConf.path ? "→ " + result.finalUrl.replace(CONFIG.FRONTEND, "") : ""} ${result.loadTime}ms`);
    if (result.missing.length > 0) console.log(`      missing: ${result.missing.join(", ")}`);
    if (result.errors.length > 0) console.log(`      errors: ${result.errors.slice(0, 3).join("; ")}`);
  }

  await browser.close();
  return results;
}