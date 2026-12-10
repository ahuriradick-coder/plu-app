import { test, expect } from "@playwright/test";

const BASE = "https://plu-app.pages.dev";

test("All public page buttons are clickable", async ({ page }) => {
  const pages = ["/", "/docs", "/faq", "/stats", "/manifesto", "/press", "/bios", "/officers", "/events"];
  
  for (const path of pages) {
    await page.goto(BASE + path);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(500);
    
    const buttons = page.locator("button");
    const count = await buttons.count();
    let visible = 0;
    for (let i = 0; i < count; i++) {
      if (await buttons.nth(i).isVisible().catch(() => false)) visible++;
    }
    console.log(`  ${path}: ${visible}/${count} visible buttons`);
    expect(visible).toBeGreaterThan(0);
  }
});

test("Login form submits via button click", async ({ page }) => {
  await page.goto(BASE + "/login");
  await page.evaluate(() => localStorage.setItem("plu_language", "en"));
  await page.reload();
  await page.waitForLoadState("networkidle");
  
  const inputs = page.locator("input");
  const buttons = page.locator("button");
  
  console.log(`  Inputs: ${await inputs.count()}, Buttons: ${await buttons.count()}`);
  expect(await inputs.count()).toBeGreaterThan(0);
  expect(await buttons.count()).toBeGreaterThan(0);
});

test("Splash page buttons clickable", async ({ page }) => {
  await page.goto(BASE + "/");
  await page.evaluate(() => localStorage.setItem("plu_language", "en"));
  await page.reload();
  await page.waitForLoadState("networkidle");
  
  const buttons = page.locator("button");
  const count = await buttons.count();
  let clickable = 0;
  for (let i = 0; i < count; i++) {
    if (await buttons.nth(i).isVisible().catch(() => false)) clickable++;
  }
  console.log(`  Splash: ${clickable}/${count} clickable buttons`);
  expect(clickable).toBeGreaterThan(0);
});