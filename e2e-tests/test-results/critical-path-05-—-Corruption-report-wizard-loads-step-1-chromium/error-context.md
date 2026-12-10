# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: critical-path.spec.ts >> 05 — Corruption report wizard loads step 1
- Location: tests\critical-path.spec.ts:98:1

# Error details

```
Error: expect(received).toBeLessThan(expected)

Expected: < 400
Received:   404
```

# Page snapshot

```yaml
- generic [active] [ref=e1]: Cannot GET /corruption/report
```

# Test source

```ts
  1   | ﻿import { test, expect } from '@playwright/test';
  2   | 
  3   | function collectErrors(page) {
  4   |   const errors = [];
  5   |   page.on('console', (msg) => {
  6   |     if (msg.type() === 'error') errors.push('CONSOLE: ' + msg.text());
  7   |   });
  8   |   page.on('pageerror', (err) => errors.push('PAGE ERROR: ' + err.message));
  9   |   page.on('requestfailed', (req) => {
  10  |     if (!req.url().includes('favicon')) {
  11  |       errors.push('NETWORK FAIL: ' + req.url() + ' — ' + (req.failure()?.errorText || ''));
  12  |     }
  13  |   });
  14  |   return errors;
  15  | }
  16  | 
  17  | // ============================================================
  18  | // TEST 1 — Homepage loads with real content, no JS errors
  19  | // ============================================================
  20  | test('01 — Homepage loads + no JS errors', async ({ page }) => {
  21  |   const errors = collectErrors(page);
  22  |   const resp = await page.goto('/');
  23  |   expect(resp?.status(), 'HTTP status').toBeLessThan(400);
  24  |   await page.waitForLoadState('networkidle');
  25  | 
  26  |   const body = await page.locator('body').innerText();
  27  |   expect(body.length, 'Body should have content').toBeGreaterThan(100);
  28  |   expect(body, 'Should not show 404 JSON').not.toMatch(/^\{.*"error".*\}$/s);
  29  |   expect(errors, 'No JS errors on homepage').toHaveLength(0);
  30  | });
  31  | 
  32  | // ============================================================
  33  | // TEST 2 — All public pages load
  34  | // ============================================================
  35  | test('02 — Public pages all load', async ({ page }) => {
  36  |   const publicPages = [
  37  |     { path: '/docs',  name: 'Docs' },
  38  |     { path: '/faq',   name: 'FAQ' },
  39  |     { path: '/stats', name: 'Public Stats' },
  40  |     { path: '/manifesto', name: 'Manifesto' },
  41  |     { path: '/press', name: 'Press Gallery' },
  42  |     { path: '/bios',  name: 'Public Bios' },
  43  |     { path: '/officers', name: 'Officers' },
  44  |     { path: '/events', name: 'Events' },
  45  |   ];
  46  | 
  47  |   for (const p of publicPages) {
  48  |     const resp = await page.goto(p.path);
  49  |     expect(resp?.status(), p.name + ' HTTP status').toBeLessThan(400);
  50  |     await page.waitForLoadState('networkidle');
  51  |     const body = await page.locator('body').innerText();
  52  |     expect(body.length, p.name + ' body content').toBeGreaterThan(50);
  53  |     // Page should NOT show "Not Found" or blank
  54  |     expect(body, p.name + ' not blank').not.toMatch(/^\s*$/);
  55  |     console.log('   ✓ ' + p.name);
  56  |   }
  57  | });
  58  | 
  59  | // ============================================================
  60  | // TEST 3 — Login page loads, form exists
  61  | // ============================================================
  62  | test('03 — Login page renders form', async ({ page }) => {
  63  |   const resp = await page.goto('/login');
  64  |   expect(resp?.status()).toBeLessThan(400);
  65  |   await page.waitForLoadState('networkidle');
  66  | 
  67  |   // At least one input should exist
  68  |   const inputs = page.locator('input');
  69  |   const count = await inputs.count();
  70  |   expect(count, 'Login page should have input fields').toBeGreaterThan(0);
  71  | 
  72  |   // At least one button should exist
  73  |   const buttons = page.locator('button');
  74  |   expect(await buttons.count(), 'Login page should have buttons').toBeGreaterThan(0);
  75  | });
  76  | 
  77  | // ============================================================
  78  | // TEST 4 — Protected routes redirect to login
  79  | // ============================================================
  80  | test('04 — Protected routes redirect unauthenticated users', async ({ page }) => {
  81  |   const protectedRoutes = ['/dashboard', '/admin', '/my-card', '/review'];
  82  | 
  83  |   for (const route of protectedRoutes) {
  84  |     await page.goto(route);
  85  |     await page.waitForTimeout(1500);
  86  |     const url = page.url();
  87  |     // Should redirect to login OR show login prompt — NOT show admin content
  88  |     expect(
  89  |       url, route + ' should redirect to login'
  90  |     ).toMatch(/login|splash|^https:\/\/plu-app\.onrender\.com\/$/);
  91  |     console.log('   ✓ ' + route + ' redirected');
  92  |   }
  93  | });
  94  | 
  95  | // ============================================================
  96  | // TEST 5 — Corruption report wizard loads
  97  | // ============================================================
  98  | test('05 — Corruption report wizard loads step 1', async ({ page }) => {
  99  |   const resp = await page.goto('/corruption/report');
> 100 |   expect(resp?.status()).toBeLessThan(400);
      |                          ^ Error: expect(received).toBeLessThan(expected)
  101 |   await page.waitForLoadState('networkidle');
  102 | 
  103 |   const body = await page.locator('body').innerText();
  104 |   // Should show the wizard or a login prompt (protected route)
  105 |   expect(body.length).toBeGreaterThan(30);
  106 |   // Should NOT show JSON error
  107 |   expect(body).not.toMatch(/^{"error"/);
  108 | });
  109 | 
  110 | // ============================================================
  111 | // TEST 6 — New pages we just built all load
  112 | // ============================================================
  113 | test('06 — New built pages all load', async ({ page }) => {
  114 |   const newPages = [
  115 |     { path: '/elections', name: 'Elections' },
  116 |     { path: '/stories', name: 'Stories' },
  117 |     { path: '/rewards', name: 'Rewards' },
  118 |     { path: '/canvassing', name: 'Canvassing' },
  119 |     { path: '/phone-bank', name: 'Phone Banking' },
  120 |     { path: '/field-ops', name: 'Field Ops' },
  121 |     { path: '/donations', name: 'Donations' },
  122 |     { path: '/polls', name: 'Polls' },
  123 |     { path: '/social', name: 'Social' },
  124 |     { path: '/referral', name: 'Referral' },
  125 |     { path: '/leaderboard', name: 'Leaderboard' },
  126 |     { path: '/nominations', name: 'Nominations' },
  127 |     { path: '/e-ballot', name: 'E-Ballot' },
  128 |     { path: '/coi', name: 'COI' },
  129 |     { path: '/delegates', name: 'Delegates' },
  130 |     { path: '/policy-voting', name: 'Policy Voting' },
  131 |     { path: '/live-video', name: 'Live Video' },
  132 |     { path: '/passkey', name: 'Passkey' },
  133 |   ];
  134 | 
  135 |   for (const p of newPages) {
  136 |     const resp = await page.goto(p.path);
  137 |     expect(resp?.status(), p.name + ' HTTP status').toBeLessThan(400);
  138 |     await page.waitForLoadState('networkidle');
  139 |     const body = await page.locator('body').innerText();
  140 |     expect(body.length, p.name + ' body content').toBeGreaterThan(20);
  141 |     console.log('   ✓ ' + p.name);
  142 |   }
  143 | });
  144 | 
  145 | // ============================================================
  146 | // TEST 7 — 404 page handled gracefully
  147 | // ============================================================
  148 | test('07 — 404 page is graceful', async ({ page }) => {
  149 |   const resp = await page.goto('/this-page-does-not-exist-e2e-test');
  150 |   await page.waitForLoadState('networkidle');
  151 |   const body = await page.locator('body').innerText();
  152 |   expect(body.length, '404 page should show content').toBeGreaterThan(20);
  153 | });
  154 | 
  155 | // ============================================================
  156 | // TEST 8 — API endpoints return JSON
  157 | // ============================================================
  158 | test('08 — Backend API endpoints respond', async ({ request }) => {
  159 |   const endpoints = [
  160 |     '/api/health',
  161 |     '/api/stats',
  162 |     '/api/points/badges',
  163 |     '/api/officers',
  164 |     '/api/events',
  165 |     '/api/docs',
  166 |     '/api/search?q=moh',
  167 |     '/api/training/modules',
  168 |     '/api/elections/candidates',
  169 |   ];
  170 | 
  171 |   for (const ep of endpoints) {
  172 |     const r = await request.get(ep);
  173 |     expect(r.status(), ep + ' status').toBeLessThan(500);
  174 |     const contentType = r.headers()['content-type'] || '';
  175 |     if (r.ok()) {
  176 |       expect(contentType, ep + ' should return JSON').toContain('json');
  177 |     }
  178 |     console.log('   ✓ ' + ep + ' → ' + r.status());
  179 |   }
  180 | });
  181 | 
  182 | // ============================================================
  183 | // TEST 9 — No console errors on key pages
  184 | // ============================================================
  185 | test('09 — Key pages have no console errors', async ({ page }) => {
  186 |   const keyPages = ['/', '/docs', '/faq', '/stats', '/manifesto'];
  187 | 
  188 |   for (const path of keyPages) {
  189 |     const errors = collectErrors(page);
  190 |     await page.goto(path);
  191 |     await page.waitForLoadState('networkidle');
  192 |     await page.waitForTimeout(500);
  193 |     expect(errors, path + ' should have no console errors').toHaveLength(0);
  194 |     console.log('   ✓ ' + path + ' — clean');
  195 |   }
  196 | });
  197 | 
  198 | // ============================================================
  199 | // TEST 10 — Mobile viewport works
  200 | // ============================================================
```