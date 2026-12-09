import prisma from "../src/lib/prisma.js";

const OFFICERS = [
  { poNumber: "PLU-NAT-001", name: "Sample National Chairperson", role: "National Chairperson", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: true, displayOrder: 1, bio: "Leads the party nationally." },
  { poNumber: "PLU-NAT-002", name: "Sample Secretary General", role: "Secretary General", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: true, displayOrder: 2, bio: "Chief administrative officer of the party." },
  { poNumber: "PLU-NAT-003", name: "Sample National Treasurer", role: "National Treasurer", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: false, displayOrder: 3 },
  { poNumber: "PLU-NAT-004", name: "Sample National Organising Secretary", role: "National Organising Secretary", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: false, displayOrder: 4 },
  { poNumber: "PLU-NAT-005", name: "Sample National Youth Leader", role: "National Youth Leader", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: true, displayOrder: 5 },
  { poNumber: "PLU-NAT-006", name: "Sample National Womens Leader", role: "National Womens Leader", location: "Kampala", level: "national", region: "Central", district: "Kampala", publicContact: true, displayOrder: 6 },
  { poNumber: "PLU-REG-C-001", name: "Sample Central Regional Coordinator", role: "Regional Coordinator", location: "Mukono", level: "regional", region: "Central", district: "Mukono", publicContact: false, displayOrder: 10 },
  { poNumber: "PLU-REG-E-001", name: "Sample Eastern Regional Coordinator", role: "Regional Coordinator", location: "Mbale", level: "regional", region: "Eastern", district: "Mbale", publicContact: false, displayOrder: 11 },
  { poNumber: "PLU-REG-N-001", name: "Sample Northern Regional Coordinator", role: "Regional Coordinator", location: "Gulu", level: "regional", region: "Northern", district: "Gulu", publicContact: false, displayOrder: 12 },
  { poNumber: "PLU-REG-W-001", name: "Sample Western Regional Coordinator", role: "Regional Coordinator", location: "Mbarara", level: "regional", region: "Western", district: "Mbarara", publicContact: false, displayOrder: 13 },
  { poNumber: "PLU-DIS-KLA-001", name: "Sample Kampala District Chairperson", role: "District Chairperson", location: "Kampala", level: "district", region: "Central", district: "Kampala", publicContact: false, displayOrder: 20 },
  { poNumber: "PLU-DIS-WAK-001", name: "Sample Wakiso District Chairperson", role: "District Chairperson", location: "Wakiso", level: "district", region: "Central", district: "Wakiso", publicContact: false, displayOrder: 21 },
  { poNumber: "PLU-DIS-JIN-001", name: "Sample Jinja District Chairperson", role: "District Chairperson", location: "Jinja", level: "district", region: "Eastern", district: "Jinja", publicContact: false, displayOrder: 22 },
  { poNumber: "PLU-DIS-MBA-001", name: "Sample Mbarara District Chairperson", role: "District Chairperson", location: "Mbarara", level: "district", region: "Western", district: "Mbarara", publicContact: false, displayOrder: 23 },
  { poNumber: "PLU-DIS-GUL-001", name: "Sample Gulu District Chairperson", role: "District Chairperson", location: "Gulu", level: "district", region: "Northern", district: "Gulu", publicContact: false, displayOrder: 24 },
];

async function main() {
  let created = 0;
  let skipped = 0;
  for (const o of OFFICERS) {
    const exists = await prisma.patrioticOfficer.findUnique({ where: { poNumber: o.poNumber } });
    if (exists) { skipped++; continue; }
    await prisma.patrioticOfficer.create({ data: { ...o, status: "ACTIVE" } });
    created++;
  }
  console.log("[seed] created=" + created + " skipped=" + skipped);
}

main()
  .then(function() { process.exit(0); })
  .catch(function(e) { console.error(e); process.exit(1); });