import { runPageAudit } from "./audit-pages.mjs";
import { runApiAudit } from "./audit-api.mjs";
import { runAuthAudit } from "./audit-auth.mjs";
import fs from "fs";

async function main() {
  console.log("\x1b[36m╔════════════════════════════════════════════════════════╗\x1b[0m");
  console.log("\x1b[36m║  PLU Mobi - Full System Audit                          ║\x1b[0m");
  console.log("\x1b[36m║  " + new Date().toISOString() + "                      ║\x1b[0m");
  console.log("\x1b[36m╚════════════════════════════════════════════════════════╝\x1b[0m");

  const startTime = Date.now();

  const publicPages = await runPageAudit(false);
  const apiResults = await runApiAudit();
  const authResults = await runAuthAudit();

  const allResults = {
    timestamp: new Date().toISOString(),
    duration: Date.now() - startTime,
    publicPages,
    apiEndpoints: apiResults,
    authenticatedPages: authResults
  };

  // Summary
  const pubPass = publicPages.filter(r => r.pass).length;
  const apiPass = apiResults.filter(r => r.pass).length;
  const authPass = authResults.filter(r => r.pass).length;
  const totalPass = pubPass + apiPass + authPass;
  const totalChecks = publicPages.length + apiResults.length + authResults.length;

  console.log("\n\x1b[36m╔════════════════════════════════════════════════════════╗\x1b[0m");
  console.log("\x1b[36m║  SUMMARY                                               ║\x1b[0m");
  console.log("\x1b[36m╚════════════════════════════════════════════════════════╝\x1b[0m");
  console.log(`  Public Pages:  ${pubPass}/${publicPages.length} passed`);
  console.log(`  API Endpoints: ${apiPass}/${apiResults.length} passed`);
  console.log(`  Auth Pages:    ${authPass}/${authResults.length} passed`);
  console.log(`  \x1b[1mTotal:         ${totalPass}/${totalChecks} passed\x1b[0m`);
  console.log(`  Duration:      ${(Date.now() - startTime) / 1000}s`);

  // Write JSON report
  fs.writeFileSync("audit-report.json", JSON.stringify(allResults, null, 2));
  console.log("\n  \x1b[32mReport: audit-report.json\x1b[0m");
  console.log("  \x1b[32mScreenshots: audit-screenshots/\x1b[0m");

  const failures = totalChecks - totalPass;
  if (failures > 0) {
    console.log(`\n\x1b[31m  ${failures} check(s) failed - see audit-report.json for details\x1b[0m`);
    process.exit(1);
  } else {
    console.log("\n\x1b[32m  All checks passed!\x1b[0m");
    process.exit(0);
  }
}

main().catch(e => {
  console.error("\x1b[31mAudit crashed:\x1b[0m", e);
  process.exit(2);
});