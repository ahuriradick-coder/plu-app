import puppeteer from "puppeteer";
const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();

page.on("request", (req) => {
  if (req.url().includes("/api/")) console.log(`[REQ] ${req.method()} ${req.url()}  body=${req.postData() || ""}`);
});
page.on("response", async (res) => {
  if (res.url().includes("/api/")) {
    console.log(`[RES] ${res.status()} ${res.url()}`);
    try { console.log(`      body: ${(await res.text()).substring(0, 300)}`); } catch {}
  }
});
page.on("console", (msg) => {
  if (msg.type() === "error" || msg.type() === "warn") console.log(`[CONSOLE ${msg.type()}] ${msg.text()}`);
});
page.on("pageerror", (err) => console.log(`[PAGE ERROR] ${err.message}`));

console.log("=== Load + wait for form ===");
await page.goto("https://plu-app.pages.dev", { waitUntil: "networkidle2", timeout: 60000 });
await page.waitForSelector('#identifier', { timeout: 20000 });
console.log("Form rendered");

// Inspect the form structure before submit
console.log("\n=== Form + button analysis ===");
const formInfo = await page.evaluate(() => {
  const form = document.querySelector("form");
  const pinInput = document.querySelector("#pin");
  const idInput = document.querySelector("#identifier");
  const buttons = Array.from(document.querySelectorAll("button")).map(b => ({
    text: b.textContent.trim().substring(0, 30),
    type: b.type || "(none)",
    formAction: b.formAction || null,
    onclick: b.onclick ? "attached" : "none",
    disabled: b.disabled,
  }));
  return {
    hasForm: !!form,
    formAction: form?.getAttribute("action") || "(none)",
    formMethod: form?.getAttribute("method") || "(none)",
    formOnsubmit: form?.onsubmit ? "attached" : "none",
    pinInputInForm: pinInput ? form?.contains(pinInput) : null,
    idInputInForm: idInput ? form?.contains(idInput) : null,
    buttons
  };
});
console.log(JSON.stringify(formInfo, null, 2));

// Fill
console.log("\n=== Fill + submit ===");
await page.click('#identifier', { clickCount: 3 });
await page.type('#identifier', 'PC-100019', { delay: 30 });
await page.click('#pin', { clickCount: 3 });
await page.type('#pin', '123456', { delay: 30 });

// Watch for navigation or reload
let navFired = false;
page.on("framenavigated", (frame) => {
  if (frame === page.mainFrame()) {
    console.log(`[NAV] ${frame.url()}`);
    navFired = true;
  }
});

// Try submitting via Enter key in the PIN field (most forms handle this)
console.log("Pressing Enter in PIN field...");
await page.focus('#pin');
await page.keyboard.press('Enter');

await new Promise(r => setTimeout(r, 3000));
console.log("URL after Enter:", page.url());

// Reset if it reloaded, retry via button click
if (!page.url().includes("dashboard")) {
  await page.waitForSelector('#identifier', { timeout: 20000 });
  await page.click('#identifier', { clickCount: 3 });
  await page.type('#identifier', 'PC-100019', { delay: 30 });
  await page.click('#pin', { clickCount: 3 });
  await page.type('#pin', '123456', { delay: 30 });

  // Find and click the actual submit button by precise text
  console.log("\nClicking the button with text 'Secure Sign In'...");
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("button"));
    const target = btns.find(b => /Secure Sign In|Sign In/i.test(b.textContent));
    if (target) {
      console.log("Clicking: " + target.textContent);
      target.click();
    } else {
      console.log("Not found: " + btns.map(b => b.textContent.trim()).join(" | "));
    }
  });
}

await new Promise(r => setTimeout(r, 5000));
console.log("\nURL after button click:", page.url());

// Dump any visible error
const pageText = await page.evaluate(() => document.body.innerText.substring(0, 300));
console.log("Page text:", pageText.replace(/\s+/g, " "));

// localStorage
const storage = await page.evaluate(() => {
  const o = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    o[k] = localStorage.getItem(k).substring(0, 50);
  }
  return o;
});
console.log("localStorage:", JSON.stringify(storage, null, 2));

await browser.close();