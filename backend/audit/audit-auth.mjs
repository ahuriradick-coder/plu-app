import puppeteer from "puppeteer";
import { CONFIG } from "./config.mjs";

export async function runAuthAudit() {
  console.log("\n=== AUTHENTICATED PAGE AUDIT ===");
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    defaultViewport: { width: 1280, height: 800 }
  });
  const page = await browser.newPage();
  const results = [];

  try {
    // Login first
    console.log("  → Logging in as " + CONFIG.ADMIN.identifier + "...");
    await page.goto(CONFIG.FRONTEND + "/login", { waitUntil: "networkidle2", timeout: 30000 });

    // Wait for form to render (splash may delay)
    await page.waitForSelector("#identifier", { timeout: 20000 });
    await page.click("#identifier", { clickCount: 3 });
    await page.type("#identifier", CONFIG.ADMIN.identifier);
    await page.click("#pin", { clickCount: 3 });
    await page.type("#pin", CONFIG.ADMIN.pin);

    const loginBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll("button"));
      return btns.find(b => /Secure Sign In|Sign In/i.test(b.textContent));
    });
    if (loginBtn) {
      await loginBtn.asElement().click();
    }

    // Wait for navigation to dashboard/admin
    await new Promise(r => setTimeout(r, 4000));
    const loggedInUrl = page.url();
    const token = await page.evaluate(() => localStorage.getItem("plu_token"));

    if (!token) {
      console.log("  ✗ Login failed - no token in localStorage");
      results.push({ name: "Login", pass: false, error: "No token received" });
      await browser.close();
      return results;
    }

    console.log("  ✓ Login success - token present, URL: " + loggedInUrl.replace(CONFIG.FRONTEND, ""));
    results.push({ name: "Login", pass: true, finalUrl: loggedInUrl });

    // Now test each authenticated page
    for (const pageConf of CONFIG.AUTH_PAGES) {
      const p = await browser.newPage();
      const errors = [];
      p.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
      p.on("pageerror", (err) => errors.push(err.message));

      // Copy localStorage token from login page
      await p.goto(CONFIG.FRONTEND + pageConf.path, { waitUntil: "networkidle2", timeout: 30000 });
      // Wait up to 10s for expected content
      const expectArr = pageConf.expect || [];
      let waited = 0;
      while (waited < 10000) {
        const t = await p.evaluate(() => document.body.innerText);
        if (expectArr.length === 0 || expectArr.some(kw => t.includes(kw))) break;
        await new Promise(r => setTimeout(r, 500));
        waited += 500;
      }

      const text = await p.evaluate(() => document.body.innerText);
      const finalUrl = p.url();
      const missing = pageConf.expect.filter(kw => !text.includes(kw));

      const pass = errors.length === 0 && missing.length === 0;
      const icon = pass ? "✓" : "✗";
      const color = pass ? "\x1b[32m" : "\x1b[31m";
      console.log(`  ${color}${icon}\x1b[0m ${pageConf.path.padEnd(25)} ${finalUrl.replace(CONFIG.FRONTEND, "")}`);
      if (missing.length > 0) console.log(`      missing: ${missing.join(", ")}`);
      if (errors.length > 0) console.log(`      errors: ${errors.slice(0, 3).join("; ")}`);

      results.push({ name: pageConf.name, path: pageConf.path, pass, finalUrl, missing, errors });
      await p.close();
    }
  } catch (e) {
    console.log("  ✗ Auth audit failed: " + e.message);
    results.push({ name: "Auth Flow", pass: false, error: e.message });
  } finally {
    await browser.close();
  }

  return results;
}