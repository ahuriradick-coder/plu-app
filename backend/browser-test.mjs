import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"]
});
const page = await browser.newPage();

// Log EVERY request/response
page.on("request", (req) => {
  if (req.url().includes("/api/")) {
    console.log(`[REQ] ${req.method()} ${req.url()}`);
    const postData = req.postData();
    if (postData) console.log(`      body: ${postData}`);
  }
});

page.on("response", async (res) => {
  if (res.url().includes("/api/")) {
    console.log(`[RES] ${res.status()} ${res.url()}`);
    try {
      const body = await res.text();
      console.log(`      body: ${body.substring(0, 300)}`);
    } catch {}
  }
});

page.on("console", (msg) => {
  console.log(`[CONSOLE ${msg.type()}] ${msg.text()}`);
});

page.on("pageerror", (err) => {
  console.log(`[PAGE ERROR] ${err.message}`);
});

page.on("requestfailed", (req) => {
  console.log(`[REQ FAILED] ${req.url()} - ${req.failure()?.errorText}`);
});

console.log("=== Navigating to login page ===");
await page.goto("https://plu-app.pages.dev", { waitUntil: "networkidle2", timeout: 60000 });

// Wait for the form to render
await new Promise(r => setTimeout(r, 2000));

console.log("\n=== Finding inputs ===");

// Dump all inputs on the page so we know what to fill
const inputs = await page.$$eval("input", els => els.map(e => ({
  type: e.type, name: e.name, placeholder: e.placeholder, id: e.id, value: e.value
})));
console.log("Inputs found:", JSON.stringify(inputs, null, 2));

// Find the identifier input (first non-PIN input)
// and the PIN input (type=password or maxlength=6)
const identifierInput = await page.$('input:not([type="password"]):not([type="hidden"])');
const pinInput = await page.$('input[type="password"]') || await page.$('input[maxlength="6"]');

if (!identifierInput || !pinInput) {
  console.log("ERROR: Could not find login inputs");
  await browser.close();
  process.exit(1);
}

// Clear and fill
await identifierInput.click({ clickCount: 3 });
await identifierInput.type("PC-100019", { delay: 30 });
await pinInput.click({ clickCount: 3 });
await pinInput.type("123456", { delay: 30 });

console.log("\n=== Values before click ===");
console.log("Identifier:", await identifierInput.evaluate(el => el.value));
console.log("PIN:", await pinInput.evaluate(el => el.value));

console.log("\n=== Clicking Sign In ===");

// Find and click the submit button
const submitBtn = await page.$('button[type="submit"]') ||
  await page.$('button:has-text("Sign In")') ||
  await page.$$eval("button", els => {
    const btn = els.find(e => e.textContent.includes("Sign In") || e.textContent.includes("Secure"));
    if (btn) btn.click();
    return !!btn;
  });

if (typeof submitBtn === "object" && submitBtn !== null && submitBtn.click) {
  await submitBtn.click();
}

// Wait up to 15s for navigation or error
console.log("\n=== Waiting for outcome (15s max) ===");
try {
  await Promise.race([
    page.waitForNavigation({ timeout: 15000 }),
    new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 15000))
  ]);
  console.log("Navigation happened!");
} catch {
  console.log("No navigation after 15s - still on:", page.url());
}

// Check localStorage
const storage = await page.evaluate(() => {
  const out = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    out[k] = localStorage.getItem(k)?.substring(0, 50);
  }
  return out;
});
console.log("\n=== localStorage after login ===");
console.log(JSON.stringify(storage, null, 2));

// Current URL
console.log("\n=== Current URL ===");
console.log(page.url());

// Visible page text (to see if there is an error message on screen)
console.log("\n=== Page text (first 500 chars) ===");
const text = await page.evaluate(() => document.body.innerText);
console.log(text.substring(0, 500));

await browser.close();