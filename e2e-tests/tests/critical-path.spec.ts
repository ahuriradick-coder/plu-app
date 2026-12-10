import { test, expect } from '@playwright/test';

function collectErrors(page) {
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push('CONSOLE: ' + msg.text());
  });
  page.on('pageerror', (err) => errors.push('PAGE ERROR: ' + err.message));
  page.on('requestfailed', (req) => {
    if (!req.url().includes('favicon')) {
      errors.push('NETWORK FAIL: ' + req.url() + ' — ' + (req.failure()?.errorText || ''));
    }
  });
  return errors;
}

// ============================================================
// TEST 1 — Homepage loads with real content, no JS errors
// ============================================================
test('01 — Homepage loads + no JS errors', async ({ page }) => {
  const errors = collectErrors(page);
  const resp = await page.goto('/');
  expect(resp?.status(), 'HTTP status').toBeLessThan(400);
  await page.waitForLoadState('networkidle');

  const body = await page.locator('body').innerText();
  expect(body.length, 'Body should have content').toBeGreaterThan(100);
  expect(body, 'Should not show 404 JSON').not.toMatch(/^\{.*"error".*\}$/s);
  expect(errors, 'No JS errors on homepage').toHaveLength(0);
});

// ============================================================
// TEST 2 — All public pages load
// ============================================================
test('02 — Public pages all load', async ({ page }) => {
  const publicPages = [
    { path: '/docs',  name: 'Docs' },
    { path: '/faq',   name: 'FAQ' },
    { path: '/stats', name: 'Public Stats' },
    { path: '/manifesto', name: 'Manifesto' },
    { path: '/press', name: 'Press Gallery' },
    { path: '/bios',  name: 'Public Bios' },
    { path: '/officers', name: 'Officers' },
    { path: '/events', name: 'Events' },
  ];

  for (const p of publicPages) {
    const resp = await page.goto(p.path);
    expect(resp?.status(), p.name + ' HTTP status').toBeLessThan(400);
    await page.waitForLoadState('networkidle');
    const body = await page.locator('body').innerText();
    expect(body.length, p.name + ' body content').toBeGreaterThan(50);
    // Page should NOT show "Not Found" or blank
    expect(body, p.name + ' not blank').not.toMatch(/^\s*$/);
    console.log('   ✓ ' + p.name);
  }
});

// ============================================================
// TEST 3 — Login page loads, form exists
// ============================================================
test('03 — Login page renders form', async ({ page }) => {
  const resp = await page.goto('/login');
  expect(resp?.status()).toBeLessThan(400);
  await page.waitForLoadState('networkidle');

  // At least one input should exist
  const inputs = page.locator('input');
  const count = await inputs.count();
  expect(count, 'Login page should have input fields').toBeGreaterThan(0);

  // At least one button should exist
  const buttons = page.locator('button');
  expect(await buttons.count(), 'Login page should have buttons').toBeGreaterThan(0);
});

// ============================================================
// TEST 4 — Protected routes redirect to login
// ============================================================
test('04 — Protected routes redirect unauthenticated users', async ({ page }) => {
  const protectedRoutes = ['/dashboard', '/admin', '/my-card', '/review'];

  for (const route of protectedRoutes) {
    await page.goto(route);
    await page.waitForTimeout(1500);
    const url = page.url();
    // Should redirect to login OR show login prompt — NOT show admin content
    expect(
      url, route + ' should redirect to login'
    ).toMatch(/login|splash|^https:\/\/plu-app\.onrender\.com\/$/);
    console.log('   ✓ ' + route + ' redirected');
  }
});

// ============================================================
// TEST 5 — Corruption report wizard loads
// ============================================================
test('05 — Corruption report wizard loads step 1', async ({ page }) => {
  const resp = await page.goto('/corruption/report');
  expect(resp?.status()).toBeLessThan(400);
  await page.waitForLoadState('networkidle');

  const body = await page.locator('body').innerText();
  // Should show the wizard or a login prompt (protected route)
  expect(body.length).toBeGreaterThan(30);
  // Should NOT show JSON error
  expect(body).not.toMatch(/^{"error"/);
});

// ============================================================
// TEST 6 — New pages we just built all load
// ============================================================
test('06 — New built pages all load', async ({ page }) => {
  const newPages = [
    { path: '/elections', name: 'Elections' },
    { path: '/stories', name: 'Stories' },
    { path: '/rewards', name: 'Rewards' },
    { path: '/canvassing', name: 'Canvassing' },
    { path: '/phone-bank', name: 'Phone Banking' },
    { path: '/field-ops', name: 'Field Ops' },
    { path: '/donations', name: 'Donations' },
    { path: '/polls', name: 'Polls' },
    { path: '/social', name: 'Social' },
    { path: '/referral', name: 'Referral' },
    { path: '/leaderboard', name: 'Leaderboard' },
    { path: '/nominations', name: 'Nominations' },
    { path: '/e-ballot', name: 'E-Ballot' },
    { path: '/coi', name: 'COI' },
    { path: '/delegates', name: 'Delegates' },
    { path: '/policy-voting', name: 'Policy Voting' },
    { path: '/live-video', name: 'Live Video' },
    { path: '/passkey', name: 'Passkey' },
  ];

  for (const p of newPages) {
    const resp = await page.goto(p.path);
    expect(resp?.status(), p.name + ' HTTP status').toBeLessThan(400);
    await page.waitForLoadState('networkidle');
    const body = await page.locator('body').innerText();
    expect(body.length, p.name + ' body content').toBeGreaterThan(20);
    console.log('   ✓ ' + p.name);
  }
});

// ============================================================
// TEST 7 — 404 page handled gracefully
// ============================================================
test('07 — 404 page is graceful', async ({ page }) => {
  const resp = await page.goto('/this-page-does-not-exist-e2e-test');
  await page.waitForLoadState('networkidle');
  const body = await page.locator('body').innerText();
  expect(body.length, '404 page should show content').toBeGreaterThan(20);
});

// ============================================================
// TEST 8 — API endpoints return JSON
// ============================================================
test('08 — Backend API endpoints respond', async ({ request }) => {
  const endpoints = [
    '/api/health',
    '/api/stats',
    '/api/points/badges',
    '/api/officers',
    '/api/events',
    '/api/docs',
    '/api/search?q=moh',
    '/api/training/modules',
    '/api/elections/candidates',
  ];

  for (const ep of endpoints) {
    const r = await request.get(ep);
    expect(r.status(), ep + ' status').toBeLessThan(500);
    const contentType = r.headers()['content-type'] || '';
    if (r.ok()) {
      expect(contentType, ep + ' should return JSON').toContain('json');
    }
    console.log('   ✓ ' + ep + ' → ' + r.status());
  }
});

// ============================================================
// TEST 9 — No console errors on key pages
// ============================================================
test('09 — Key pages have no console errors', async ({ page }) => {
  const keyPages = ['/', '/docs', '/faq', '/stats', '/manifesto'];

  for (const path of keyPages) {
    const errors = collectErrors(page);
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
    expect(errors, path + ' should have no console errors').toHaveLength(0);
    console.log('   ✓ ' + path + ' — clean');
  }
});

// ============================================================
// TEST 10 — Mobile viewport works
// ============================================================
test('10 — Mobile viewport (iPhone) renders', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const resp = await page.goto('/');
  expect(resp?.status()).toBeLessThan(400);
  await page.waitForLoadState('networkidle');
  const body = await page.locator('body').innerText();
  expect(body.length).toBeGreaterThan(50);
});