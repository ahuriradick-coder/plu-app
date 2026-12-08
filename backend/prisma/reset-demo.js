/**
 * Resets only the members created live during a demo run.
 * Keeps all seed data (PC-DEMO01–15) intact.
 * Run after each demo, before the next one.
 *
 * Usage: node prisma/reset-demo.js
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Phones used by live-registered demo personas
const LIVE_DEMO_PHONES = [
  "0779110020", // Brenda Nakamya  (Act 2)
  "0779110021", // Joseph Okello   (Act 4)
  "0779110022", // Grace Achieng   (Act 5)
];

async function main() {
  console.log("Resetting live demo members...");

  const members = await prisma.member.findMany({
    where: { phone: { in: LIVE_DEMO_PHONES } },
    select: { id: true, pcNumber: true, name: true },
  });

  if (members.length === 0) {
    console.log("  No live demo members to clean — already reset.\n");
  } else {
    for (const m of members) {
      console.log(`  - ${m.name} (${m.pcNumber})`);
    }

    const ids = members.map((m) => m.id);
    const pcs = members.map((m) => m.pcNumber);

    // FK-safe delete order
    await prisma.consent.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.correctionTicket.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.eventRSVP.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.pushSubscription.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.reviewDecision.deleteMany({
      where: { OR: [{ memberId: { in: ids } }, { reviewerId: { in: ids } }] },
    });
    await prisma.endorsement.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.auditLog.deleteMany({
      where: { OR: [{ actorPc: { in: pcs } }, { targetPc: { in: pcs } }] },
    });
    await prisma.member.deleteMany({ where: { id: { in: ids } } });

    console.log(`\n  Cleaned ${members.length} member(s) + associated audit/endorsement rows.\n`);
  }

  // Report final counts
  const [members_, officers, endorsements, audits] = await Promise.all([
    prisma.member.count(),
    prisma.patrioticOfficer.count(),
    prisma.endorsement.count(),
    prisma.auditLog.count(),
  ]);

  console.log("Current DB state:");
  console.log(`  Members:       ${members_}       (expect 15)`);
  console.log(`  Officers:      ${officers}        (expect 6)`);
  console.log(`  Endorsements:  ${endorsements}        (expect 7)`);
  console.log(`  Audits:        ${audits}       (expect 14)`);

  if (members_ === 15 && officers === 6 && endorsements === 7 && audits === 14) {
    console.log("\n✅ DB is in demo-ready state.\n");
  } else {
    console.log("\n⚠ Counts differ from seed baseline. Run `node prisma/seed.js` to fully reset.\n");
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());