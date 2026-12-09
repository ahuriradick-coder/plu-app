import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

// Try bcryptjs first, fall back to bcrypt
let bcrypt;
try {
  bcrypt = (await import("bcryptjs")).default;
  console.log("[using bcryptjs]");
} catch {
  bcrypt = (await import("bcrypt")).default;
  console.log("[using bcrypt]");
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
await client.connect();

const r = await client.query(`
  SELECT "pcNumber", name, phone, status, "isAdmin", "isReviewer", "pinHash"
  FROM "Member"
  WHERE "pcNumber" = 'PC-100019'
`);

if (r.rows.length === 0) {
  console.log("PC-100019 NOT FOUND");
  await client.end();
  process.exit(1);
}

const m = r.rows[0];
console.log("=== PC-100019 ===");
console.log("  Name:     " + m.name);
console.log("  Phone:    " + m.phone);
console.log("  Status:   " + m.status);
console.log("  isAdmin:  " + m.isAdmin);
console.log("  pinHash:  " + (m.pinHash ? m.pinHash.substring(0, 25) + "..." : "NULL"));

if (!m.pinHash) {
  console.log("\npinHash is NULL - resetting...");
  const hash = await bcrypt.hash("123456", 12);
  await client.query(`UPDATE "Member" SET "pinHash" = $1 WHERE "pcNumber" = 'PC-100019'`, [hash]);
  console.log("Reset OK");
} else {
  console.log("\n=== Testing PIN 123456 ===");
  const ok = await bcrypt.compare("123456", m.pinHash);
  console.log("  bcrypt.compare = " + ok);
  if (!ok) {
    console.log("  Resetting to 123456...");
    const hash = await bcrypt.hash("123456", 12);
    await client.query(`UPDATE "Member" SET "pinHash" = $1 WHERE "pcNumber" = 'PC-100019'`, [hash]);
    const check = await bcrypt.compare("123456", hash);
    console.log("  Verify after reset: " + check);
  }
}

console.log("\n=== Checking if login route accepts pcNumber ===");
const authSrc = (await import("fs")).readFileSync("src/routes/auth.js", "utf8");
const loginSection = authSrc.substring(authSrc.indexOf('router.post("/login"') || authSrc.indexOf("router.post('/login'"));
const first300 = loginSection.substring(0, 600);
if (first300.includes("pcNumber")) {
  console.log("  pcNumber IS in login lookup");
} else if (first300.includes("phone: identifier")) {
  console.log("  pcNumber NOT in login lookup - needs patch");
} else {
  console.log("  Cannot determine - here's the login route start:");
  console.log(first300);
}

await client.end();