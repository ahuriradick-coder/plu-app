import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: "new",
  args: ["--no-sandbox", "--disable-setuid-sandbox"]
});
const page = await browser.newPage();

page.on("console", (msg) => {
  if (msg.type() === "error") console.log(`[CONSOLE ERROR] ${msg.text()}`);
});
page.on("pageerror", (err) => {
  console.log(`[PAGE ERROR] ${err.message}\n${err.stack || ""}`);
});

console.log("=== Navigating ===");
await page.goto("https://plu-app.pages.dev", { waitUntil: "networkidle2", timeout: 60000 });

// Wait progressively and dump page state
for (const sec of [1, 2, 3, 5, 8, 12]) {
  await new Promise(r => setTimeout(r, (sec - (sec > 1 ? [1,2,3,5,8,12][[1,2,3,5,8,12].indexOf(sec)-1] : 0)) * 1000));
  const state = await page.evaluate(() => ({
    url: location.href,
    inputs: document.querySelectorAll("input").length,
    buttons: document.querySelectorAll("button").length,
    textLen: document.body.innerText.length,
    bodyFirst100: document.body.innerText.substring(0, 100).replace(/\s+/g, " "),
  }));
  console.log(`\n[${sec}s] url=${state.url}`);
  console.log(`  inputs=${state.inputs} buttons=${state.buttons} textLen=${state.textLen}`);
  console.log(`  text: "${state.bodyFirst100}"`);
}

console.log("\n=== Full page HTML (first 3000 chars) ===");
const html = await page.content();
console.log(html.substring(0, 3000));

console.log("\n=== All iframes ===");
const iframes = await page.$$eval("iframe", els => els.map(e => ({ src: e.src, id: e.id })));
console.log(JSON.stringify(iframes, null, 2));

console.log("\n=== Looking for any input-like element ===");
const allEls = await page.evaluate(() => {
  const els = document.querySelectorAll("input, textarea, select, [contenteditable], [role='textbox']");
  return Array.from(els).map(e => ({
    tag: e.tagName,
    type: e.type,
    id: e.id,
    placeholder: e.placeholder,
    visible: e.offsetParent !== null
  }));
});
console.log(JSON.stringify(allEls, null, 2));

await browser.close();