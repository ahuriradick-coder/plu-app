import puppeteer from "puppeteer";

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();

page.on("request", (req) => {
  if (req.url().includes("/api/")) {
    console.log(`[REQ] ${req.method()} ${req.url()}`);
    const pd = req.postData();
    if (pd) console.log(`      body: ${pd}`);
  }
});
page.on("response", async (res) => {
  if (res.url().includes("/api/")) {
    console.log(`[RES] ${res.status()} ${res.url()}`);
    try {
      const body = await res.text();
      console.log(`      body: ${body.substring(0, 400)}`);
    } catch {}
  }
});
page.on("console", (msg) => {
  if (msg.type() === "error") console.log(`[CONSOLE ERROR] ${msg.text()}`);
});
page.on("pageerror", (err) => console.log(`[PAGE ERROR] ${err.message}`));

console.log("=== Loading page ===");
await page.goto("https://plu-app.pages.dev", { waitUntil: "networkidle2", timeout: 60000 });

console.log("=== Waiting for login form to render (up to 20s) ===");
try {
  await page.waitForSelector('#identifier', { timeout: 20000 });
  console.log("Login form rendered!");
} catch {
  console.log("Login form never appeared - here's the page text:");
  const text = await page.evaluate(() => document.body.innerText);
  console.log(text.substring(0, 500));
  await browser.close();
  process.exit(1);
}

console.log("\n=== Filling form ===");
await page.click('#identifier', { clickCount: 3 });
await page.type('#identifier', 'PC-100019', { delay: 30 });
await page.click('#pin', { clickCount: 3 });
await page.type('#pin', '123456', { delay: 30 });

console.log("Identifier:", await page.$eval('#identifier', el => el.value));
console.log("PIN:", await page.$eval('#pin', el => el.value));

console.log("\n=== Submitting ===");
// Find the submit button
const btnHandle = await page.evaluateHandle(() => {
  const btns = Array.from(document.querySelectorAll("button"));
  return btns.find(b => /Sign In|Secure|Login/i.test(b.textContent)) || btns.find(b => b.type === "submit");
});
if (btnHandle) {
  await btnHandle.asElement().click();
  console.log("Clicked submit");
} else {
  console.log("No submit button found");
}

console.log("\n=== Waiting for outcome (25s max) ===");
const start = Date.now();
while (Date.now() - start < 25000) {
  await new Promise(r => setTimeout(r, 1000));
  const url = page.url();
  const text = await page.evaluate(() => document.body.innerText.substring(0, 80).replace(/\s+/g, " "));
  console.log(`[${Math.round((Date.now()-start)/1000)}s] ${url}  "${text}"`);
  if (url.includes("/dashboard") || url.includes("/app") || url.includes("/home")) {
    console.log("NAVIGATED TO DASHBOARD!");
    break;
  }
  if (text.includes("incorrect") || text.includes("Forbidden") || text.includes("failed")) {
    console.log("ERROR ON SCREEN: " + text);
    break;
  }
}

const storage = await page.evaluate(() => {
  const out = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    out[k] = localStorage.getItem(k)?.substring(0, 60);
  }
  return out;
});
console.log("\n=== localStorage ===");
console.log(JSON.stringify(storage, null, 2));

console.log("\n=== Final URL ===");
console.log(page.url());

await browser.close();