/**
 * PLU Mobi - Synthetic Demo Seed
 *
 * Compliant with Blueprint V2.0 rule 8: "Use only synthetic test data."
 * All names, phones, and emails are fictional.
 *
 * Identity formats:
 *   PC numbers:  PC-100001 through PC-100015  (new numeric format)
 *   PO numbers:  PO-10001  through PO-10006   (new numeric format)
 *   Phones:      +256779100001 ... (reserved test range)
 *   Emails:      *@demo.plu-mobi.test          (RFC 2606 reserved TLD)
 *
 * Role assignment (Phase 6):
 *   PC-100010 Mohammed Ssemakula  -> role OFFICER, linked PO-10001
 *   PC-100011 Sarah Nabbosa       -> role DUAL,    linked PO-10002
 *   All other members             -> role CADRE
 *
 * Run:  node prisma/seed.js
 *
 * Idempotent: safe to re-run. Prior demo rows are deleted first.
 * Cleanup targets:
 *   - old-format data       (PC-DEMO*, PC-TEST01, PO-DEMO*)
 *   - leftover live data    (PC-HW40I3, phones 0779110020/21/22)
 *   - any PC-1* row         (seed range + app-created registrations)
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const { createHmac, randomUUID } = await import("node:crypto");

function hashNin(nin) {
  const secret = process.env.NIN_HASH_SECRET || "dev-insecure";
  return createHmac("sha256", secret).update(nin.toUpperCase()).digest("hex");
}
const DAY = 24 * 60 * 60 * 1000;
const ago = (d) => new Date(Date.now() - d * DAY);

const LIVE_DEMO_PHONES = ["0779110020", "0779110021", "0779110022"];

async function main() {
  console.log("===================================================");
  console.log(" PLU Mobi - Seeding synthetic demo data");
  console.log("===================================================\n");

  // 1. CLEAN any prior demo data
  console.log("[1/5] Cleaning prior demo data...");

  const existing = await prisma.member.findMany({
    where: {
      OR: [
        { pcNumber: { startsWith: "PC-DEMO" } },
        { pcNumber: "PC-TEST01" },
        { pcNumber: "PC-HW40I3" },
        { pcNumber: { startsWith: "PC-1" } },
        { phone: { in: LIVE_DEMO_PHONES } },
      ],
    },
    select: { id: true, pcNumber: true },
  });
  const ids = existing.map((m) => m.id);

  if (ids.length) {
    await prisma.consent.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.correctionTicket.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.eventRSVP.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.pushSubscription.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.reviewDecision.deleteMany({
      where: { OR: [{ memberId: { in: ids } }, { reviewerId: { in: ids } }] },
    });
    await prisma.endorsement.deleteMany({ where: { memberId: { in: ids } } });
    await prisma.auditLog.deleteMany({
      where: {
        OR: [
          { actorPc: { startsWith: "PC-DEMO" } },
          { targetPc: { startsWith: "PC-DEMO" } },
          { actorPc: { startsWith: "PC-1" } },
          { targetPc: { startsWith: "PC-1" } },
        ],
      },
    });
    await prisma.member.deleteMany({ where: { id: { in: ids } } });
  }

  await prisma.patrioticOfficer.deleteMany({
    where: {
      OR: [
        { poNumber: { startsWith: "PO-DEMO" } },
        { poNumber: { startsWith: "PO-1" } },
      ],
    },
  });

  console.log("  [ok] cleaned " + ids.length + " prior demo members\n");

  // 2. MEMBERS - 15 across 9 districts, all 4 regions
  console.log("[2/5] Creating 15 synthetic members across 9 districts...");

  const pinHash = await bcrypt.hash("123456", 12);

  const members = [
    { pc: "PC-100001", phone: "+256779100001", name: "Amina Nakato",       pathway: "UGANDA",   location: "Mbale",   region: "Eastern",  subCounty: "Industrial", sex: "FEMALE", status: "ACTIVE",    days: 42 },
    { pc: "PC-100002", phone: "+256779100002", name: "Moses Wanyama",      pathway: "UGANDA",   location: "Mbale",   region: "Eastern",  subCounty: "Northern",   sex: "MALE",   status: "ACTIVE",    days: 40 },
    { pc: "PC-100003", phone: "+256779100003", name: "Sarah Auma",         pathway: "UGANDA",   location: "Soroti",  region: "Eastern",  subCounty: "Soroti",     sex: "FEMALE", status: "TENTATIVE", days: 30, assistedBy: "PC-100001" },
    { pc: "PC-100004", phone: "+256779100004", name: "Peter Otim",         pathway: "UGANDA",   location: "Gulu",    region: "Northern", subCounty: "Layibi",     sex: "MALE",   status: "ACTIVE",    days: 25, assistedBy: "PC-100001" },
    { pc: "PC-100005", phone: "+256779100005", name: "Florence Kirabo",    pathway: "UGANDA",   location: "Mbarara", region: "Western",  subCounty: "Kakoba",     sex: "FEMALE", status: "ACTIVE",    days: 22 },
    { pc: "PC-100006", phone: "+256779100006", name: "David Ssekandi",     pathway: "UGANDA",   location: "Kampala", region: "Central",  subCounty: "Kawempe",    sex: "MALE",   status: "ACTIVE",    days: 20, isAdmin: true, isReviewer: true },
    { pc: "PC-100007", phone: "+256779100007", name: "Sarah Namubiru",     pathway: "UGANDA",   location: "Kampala", region: "Central",  subCounty: "Nakawa",     sex: "FEMALE", status: "TENTATIVE", days: 15 },
    { pc: "PC-100008", phone: "+256779100008", name: "John Bosco Opio",    pathway: "UGANDA",   location: "Lira",    region: "Northern", subCounty: "Adyel",      sex: "MALE",   status: "ACTIVE",    days: 12 },
    { pc: "PC-100009", phone: "+256779100009", name: "Grace Alupo",        pathway: "UGANDA",   location: "Soroti",  region: "Eastern",  subCounty: "Eastern",    sex: "FEMALE", status: "TENTATIVE", days: 10 },
    { pc: "PC-100010", phone: "+256779100010", name: "Mohammed Ssemakula", pathway: "UGANDA",   location: "Kampala", region: "Central",  subCounty: "Central",    sex: "MALE",   status: "ACTIVE",    days:  8, role: "OFFICER" },
    { pc: "PC-100011", phone: "+256779100011", name: "Sarah Nabbosa",      pathway: "DIASPORA", location: "London",  region: null,       subCounty: "None",       sex: "FEMALE", status: "ACTIVE",    days:  6, role: "DUAL" },
    { pc: "PC-100012", phone: "+256779100012", name: "Daniel Ochieng",     pathway: "UGANDA",   location: "Arua",    region: "Northern", subCounty: "Central",    sex: "MALE",   status: "ACTIVE",    days:  5 },
    { pc: "PC-100013", phone: "+256779100013", name: "Rita Atim",          pathway: "UGANDA",   location: "Gulu",    region: "Northern", subCounty: "Pece",       sex: "FEMALE", status: "ACTIVE",    days:  3, assistedBy: "PC-100001" },
    { pc: "PC-100014", phone: "+256779100014", name: "James Mugisha",      pathway: "UGANDA",   location: "Jinja",   region: "Eastern",  subCounty: "Central",    sex: "MALE",   status: "ACTIVE",    days:  2 },
    { pc: "PC-100015", phone: "+256779100015", name: "Susan Akello",       pathway: "UGANDA",   location: "Kitgum",  region: "Northern", subCounty: "Central",    sex: "FEMALE", status: "TENTATIVE", days:  1 },
  ];

  const created = {};
  for (const m of members) {
    const rec = await prisma.member.create({
      data: {
        pcNumber: m.pc,
        phone: m.phone,
        email: m.pc.toLowerCase().replace(/[^a-z0-9]/g, "") + "@demo.plu-mobi.test",
        name: m.name,
        pathway: m.pathway,
        location: m.location,
        region: m.region,
        subCounty: m.subCounty,
        sex: m.sex,
        status: m.status,
        role: m.role || "CADRE",
        pinHash,
        assistedBy: m.assistedBy || null,
        isAdmin: m.isAdmin || false,
        isReviewer: m.isReviewer || false,
        createdAt: ago(m.days),
      },
    });
    created[m.pc] = rec;
  }

  console.log("  [ok] created " + members.length + " members\n");

  // 3. PATRIOTIC OFFICERS - 6 across regions
  console.log("[3/5] Creating 6 patriotic officers (public register)...");

  const officers = [
    { poNumber: "PO-10001", name: "Mohammed Ssemakula",   role: "District Coordinator", location: "Kampala", region: "Central",  subCounty: "Central",    status: "ACTIVE" },
    { poNumber: "PO-10002", name: "Sarah Nabbosa",        role: "Regional Coordinator", location: "Gulu",    region: "Northern", subCounty: "Layibi",     status: "ACTIVE" },
    { poNumber: "PO-10003", name: "Test Officer Charlie", role: "Regional Lead",        location: "Mbarara", region: "Western",  subCounty: "Kakoba",     status: "ACTIVE" },
    { poNumber: "PO-10004", name: "Test Officer Delta",   role: "Field Liaison",        location: "Mbale",   region: "Eastern",  subCounty: "Industrial", status: "ACTIVE" },
    { poNumber: "PO-10005", name: "Test Officer Echo",    role: "Diaspora Liaison",     location: "London",  region: null,       subCounty: "None",       status: "ACTIVE" },
    { poNumber: "PO-10006", name: "Test Officer Foxtrot", role: "District Coordinator", location: "Soroti",  region: "Eastern",  subCounty: "Soroti",     status: "ACTIVE" },
  ];
  for (const o of officers) {
    await prisma.patrioticOfficer.create({ data: o });
  }

  console.log("  [ok] created " + officers.length + " officers\n");

  // 3b. PHASE 6 - link officers to their member rows
  //     PO-10001 -> PC-100010 Mohammed Ssemakula
  //     PO-10002 -> PC-100011 Sarah Nabbosa
  console.log("[3b/5] Linking officers to members (Phase 6)...");

  const linkPairs = [
    { poNumber: "PO-10001", memberPc: "PC-100010" },
    { poNumber: "PO-10002", memberPc: "PC-100011" },
  ];
  for (const { poNumber, memberPc } of linkPairs) {
    const member = created[memberPc];
    if (!member) continue;
    await prisma.patrioticOfficer.update({
      where: { poNumber },
      data: { linkedMemberId: member.id },
    });
  }

  console.log("  [ok] linked " + linkPairs.length + " officers\n");

    // 4. ENDORSEMENTS — new schema shape (Phase 1)
  console.log("[4/5] Creating endorsements (new schema)...");

  const endorsements = [
    { memberPc: "PC-100001", firstName: "Amina",  lastName: "Nakato",  nin: "CM11111111111A", ageGroup: "18-25",  district: "Mbale",   gender: "female", source: "WEB",    consentPublish: false, assistedBy: null,        days: 41 },
    { memberPc: "PC-100002", firstName: "Moses",  lastName: "Wanyama", nin: "CM22222222222B", ageGroup: "26-35",  district: "Mbale",   gender: "male",   source: "WEB",    consentPublish: true,  assistedBy: null,        days: 39 },
    { memberPc: "PC-100004", firstName: "Peter",  lastName: "Otim",    nin: "CM33333333333C", ageGroup: "36-45",  district: "Gulu",    gender: "male",   source: "MOBILE", consentPublish: false, assistedBy: "PC-100001", days: 24 },
    { memberPc: "PC-100005", firstName: "Flor",   lastName: "Kirabo",  nin: "CM44444444444D", ageGroup: "46-55",  district: "Mbarara", gender: "female", source: "WEB",    consentPublish: false, assistedBy: null,        days: 21 },
    { memberPc: "PC-100008", firstName: "John",   lastName: "Opio",    nin: "CM55555555555E", ageGroup: "26-35",  district: "Lira",    gender: "male",   source: "MOBILE", consentPublish: true,  assistedBy: null,        days: 11 },
    { memberPc: "PC-100010", firstName: "Moh",    lastName: "Ssemak",  nin: "CM66666666666F", ageGroup: "56-65",  district: "Kampala", gender: "male",   source: "WEB",    consentPublish: false, assistedBy: null,        days:  7 },
    { memberPc: "PC-100013", firstName: "Rita",   lastName: "Atim",    nin: "CM77777777777G", ageGroup: "66-plus",district: "Gulu",    gender: "female", source: "MOBILE", consentPublish: false, assistedBy: "PC-100001", days:  3 },
  ];

  for (const e of endorsements) {
    const m = created[e.memberPc];
    await prisma.endorsement.create({
      data: {
        memberId: m.id,
        firstName: e.firstName,
        lastName: e.lastName,
        gender: e.gender,
        ageGroup: e.ageGroup,
        ninHash: hashNin(e.nin),
        district: e.district,
        region: null,
        message: "I support the campaign.",
        consentGiven: true,
        consentPublish: e.consentPublish,
        source: e.source,
        submissionId: randomUUID(),
        assistedBy: e.assistedBy || null,
        createdAt: ago(e.days),
      },
    });
  }
  console.log("  [ok] created " + endorsements.length + " endorsements\n");
  // 5. AUDIT LOG
  console.log("[5/5] Creating audit log entries...");

  const audits = [
    { action: "MEMBER_REGISTERED",   actor: "PC-100001", target: "PC-100001", days: 42, meta: { source: "self",     district: "Mbale" } },
    { action: "ENDORSEMENT_CREATED", actor: "PC-100001", target: "PC-100001", days: 41, meta: { endorser: "Amina Nakato" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100002", target: "PC-100002", days: 40, meta: { source: "self",     district: "Mbale" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100001", target: "PC-100003", days: 30, meta: { source: "assisted", note: "Amina Nakato helped Sarah Auma register" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100001", target: "PC-100004", days: 25, meta: { source: "assisted", note: "Amina Nakato helped Peter Otim register" } },
    { action: "ENDORSEMENT_CREATED", actor: "PC-100001", target: "PC-100004", days: 24, meta: { source: "assisted", note: "Amina Nakato assisted endorsement" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100005", target: "PC-100005", days: 22, meta: { source: "self" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100006", target: "PC-100006", days: 20, meta: { source: "self" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100008", target: "PC-100008", days: 12, meta: { source: "self" } },
    { action: "PIN_ROTATED",         actor: "PC-100001", target: "PC-100001", days: 10, meta: { reason: "salt rounds upgraded 10 to 12" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100011", target: "PC-100011", days:  6, meta: { source: "self", pathway: "DIASPORA" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100012", target: "PC-100012", days:  5, meta: { source: "self" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100001", target: "PC-100013", days:  3, meta: { source: "assisted", note: "Amina Nakato helped Rita Atim register" } },
    { action: "MEMBER_REGISTERED",   actor: "PC-100014", target: "PC-100014", days:  2, meta: { source: "self" } },
  ];

  for (const a of audits) {
    await prisma.auditLog.create({
      data: {
        action: a.action,
        actorPc: a.actor,
        targetPc: a.target,
        meta: JSON.stringify(a.meta),
        createdAt: ago(a.days),
      },
    });
  }

  console.log("  [ok] created " + audits.length + " audit entries\n");

  // SUMMARY
  const [totalMembers, totalOfficers, totalEndorsements, totalAudits] =
    await Promise.all([
      prisma.member.count(),
      prisma.patrioticOfficer.count(),
      prisma.endorsement.count(),
      prisma.auditLog.count(),
    ]);

  console.log("===================================================");
  console.log(" SEED COMPLETE");
  console.log("===================================================");
  console.log("  Members:       " + totalMembers);
  console.log("  Officers:      " + totalOfficers);
  console.log("  Endorsements:  " + totalEndorsements);
  console.log("  Audit entries: " + totalAudits);
  console.log("");
  console.log(" DEMO CREDENTIALS  (all PINs = 123456)");
  console.log(" ---------------------------------------------------");
  console.log("  Amina Nakato       - CADRE, ACTIVE");
  console.log("    phone: +256779100001   PC: PC-100001");
  console.log("");
  console.log("  David Ssekandi     - CADRE, ACTIVE, admin + reviewer");
  console.log("    phone: +256779100006   PC: PC-100006");
  console.log("");
  console.log("  Sarah Auma         - CADRE, TENTATIVE (verify screen demo)");
  console.log("    phone: +256779100003   PC: PC-100003");
  console.log("");
  console.log("  Mohammed Ssemakula - OFFICER (Phase 6)");
  console.log("    phone: +256779100010   PC: PC-100010   PO: PO-10001");
  console.log("");
  console.log("  Sarah Nabbosa      - DUAL (Phase 6)");
  console.log("    phone: +256779100011   PC: PC-100011   PO: PO-10002");
  console.log("");
  console.log(" PUBLIC OFFICERS REGISTER");
  console.log(" ---------------------------------------------------");
  console.log("  PO-10001  Mohammed Ssemakula   Kampala  (District Coordinator)  [linked PC-100010]");
  console.log("  PO-10002  Sarah Nabbosa        Gulu     (Regional Coordinator)  [linked PC-100011]");
  console.log("  PO-10003  Test Officer Charlie Mbarara  (Regional Lead)");
  console.log("  PO-10004  Test Officer Delta   Mbale    (Field Liaison)");
  console.log("  PO-10005  Test Officer Echo    London   (Diaspora Liaison)");
  console.log("  PO-10006  Test Officer Foxtrot Soroti   (District Coordinator)");
  console.log("");
  console.log(" All data is SYNTHETIC (Blueprint V2.0 rule 8).");
  console.log(" Phones: +256779... (reserved)  Emails: @demo.plu-mobi.test");
  console.log(" No live plu.org.ug data was used.");
  console.log("===================================================\n");
}

main()
  .catch((e) => {
    console.error("SEED FAILED:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });