# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: buttons-real.spec.ts >> All public page buttons are clickable
- Location: tests\buttons-real.spec.ts:5:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Tearing down "context" exceeded the test timeout of 60000ms.
```

```
Fixture "trace recording" timeout of 60000ms exceeded during teardown.
```

```
Error: page.goto: net::ERR_ABORTED at https://plu-app.pages.dev/docs
Call log:
  - navigating to "https://plu-app.pages.dev/docs", waiting until "load"

```

# Test source

```ts
  1  | ﻿import { test, expect } from "@playwright/test";
  2  | 
  3  | const BASE = "https://plu-app.pages.dev";
  4  | 
  5  | test("All public page buttons are clickable", async ({ page }) => {
  6  |   const pages = ["/", "/docs", "/faq", "/stats", "/manifesto", "/press", "/bios", "/officers", "/events"];
  7  |   
  8  |   for (const path of pages) {
> 9  |     await page.goto(BASE + path);
     |                ^ Error: page.goto: net::ERR_ABORTED at https://plu-app.pages.dev/docs
  10 |     await page.waitForLoadState("networkidle");
  11 |     await page.waitForTimeout(500);
  12 |     
  13 |     const buttons = page.locator("button");
  14 |     const count = await buttons.count();
  15 |     let visible = 0;
  16 |     for (let i = 0; i < count; i++) {
  17 |       if (await buttons.nth(i).isVisible().catch(() => false)) visible++;
  18 |     }
  19 |     console.log(`  ${path}: ${visible}/${count} visible buttons`);
  20 |     expect(visible).toBeGreaterThan(0);
  21 |   }
  22 | });
  23 | 
  24 | test("Login form submits via button click", async ({ page }) => {
  25 |   await page.goto(BASE + "/login");
  26 |   await page.evaluate(() => localStorage.setItem("plu_language", "en"));
  27 |   await page.reload();
  28 |   await page.waitForLoadState("networkidle");
  29 |   
  30 |   const inputs = page.locator("input");
  31 |   const buttons = page.locator("button");
  32 |   
  33 |   console.log(`  Inputs: ${await inputs.count()}, Buttons: ${await buttons.count()}`);
  34 |   expect(await inputs.count()).toBeGreaterThan(0);
  35 |   expect(await buttons.count()).toBeGreaterThan(0);
  36 | });
  37 | 
  38 | test("Splash page buttons clickable", async ({ page }) => {
  39 |   await page.goto(BASE + "/");
  40 |   await page.evaluate(() => localStorage.setItem("plu_language", "en"));
  41 |   await page.reload();
  42 |   await page.waitForLoadState("networkidle");
  43 |   
  44 |   const buttons = page.locator("button");
  45 |   const count = await buttons.count();
  46 |   let clickable = 0;
  47 |   for (let i = 0; i < count; i++) {
  48 |     if (await buttons.nth(i).isVisible().catch(() => false)) clickable++;
  49 |   }
  50 |   console.log(`  Splash: ${clickable}/${count} clickable buttons`);
  51 |   expect(clickable).toBeGreaterThan(0);
  52 | });
```