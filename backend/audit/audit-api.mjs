import { CONFIG } from "./config.mjs";

async function testEndpoint(ep) {
  const start = Date.now();
  try {
    const res = await fetch(CONFIG.API + ep.path, {
      method: ep.method,
      headers: { "Content-Type": "application/json" },
    });
    const latency = Date.now() - start;
    const ok = res.status === ep.expectStatus;
    return {
      path: ep.path,
      method: ep.method,
      status: res.status,
      expected: ep.expectStatus,
      latency,
      pass: ok,
      error: ok ? null : "Expected " + ep.expectStatus + ", got " + res.status
    };
  } catch (e) {
    return {
      path: ep.path,
      method: ep.method,
      status: 0,
      expected: ep.expectStatus,
      latency: Date.now() - start,
      pass: false,
      error: e.message
    };
  }
}

export async function runApiAudit() {
  console.log("\n=== API ENDPOINT AUDIT ===");
  const results = [];
  for (const ep of CONFIG.API_ENDPOINTS) {
    const r = await testEndpoint(ep);
    results.push(r);
    const icon = r.pass ? "✓" : "✗";
    const color = r.pass ? "\x1b[32m" : "\x1b[31m";
    console.log(`  ${color}${icon}\x1b[0m ${r.method.padEnd(6)} ${r.path.padEnd(35)} ${r.status} ${r.latency}ms${r.error ? " - " + r.error : ""}`);
  }
  return results;
}