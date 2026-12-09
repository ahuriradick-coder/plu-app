import pg from "pg";
import dotenv from "dotenv";
dotenv.config();
const client = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
await client.connect();

console.log("=== Total members ===");
const total = await client.query(`SELECT COUNT(*) FROM "Member"`);
console.log("  " + total.rows[0].count);

console.log("\n=== Members with admin/reviewer flags ===");
const admins = await client.query(`
  SELECT id, "pcNumber", name, phone, "isAdmin", "isReviewer", role, status
  FROM "Member"
  WHERE "isAdmin" = true OR "isReviewer" = true
  ORDER BY "isAdmin" DESC, name
`);
for (const r of admins.rows) {
  console.log(`  ${r.pcNumber}  ${r.name}  phone=${r.phone || "(none)"}  isAdmin=${r.isAdmin}  isReviewer=${r.isReviewer}  role=${r.role}  status=${r.status}`);
}

console.log("\n=== First 10 members (for login test) ===");
const sample = await client.query(`
  SELECT "pcNumber", name, phone, role, status
  FROM "Member"
  ORDER BY "createdAt" ASC
  LIMIT 10
`);
for (const r of sample.rows) {
  console.log(`  ${r.pcNumber}  ${r.name}  phone=${r.phone || "(none)"}  role=${r.role}  status=${r.status}`);
}

console.log("\n=== Search for the phone you tried (0792882013 / +256792882013) ===");
const match = await client.query(`
  SELECT "pcNumber", name, phone, role, status
  FROM "Member"
  WHERE phone LIKE '%792882013%' OR phone LIKE '%792882013%'
`);
if (match.rows.length === 0) {
  console.log("  NO MATCH - that phone is not registered");
} else {
  for (const r of match.rows) {
    console.log(`  ${r.pcNumber}  ${r.name}  phone=${r.phone}  role=${r.role}  status=${r.status}`);
  }
}

await client.end();