/**
 * Public statistics — LIVE from the database.
 *
 * Per directive §5.7: no hard-coded numbers. Every response is a fresh query.
 *
 * Endpoints:
 *   GET /api/stats            — summary (members, endorsements, districts, cases, audits)
 *   GET /api/stats/districts  — { district: count, ... } matching website's district map
 *   GET /api/stats/regions    — { region: count } for Northern/Eastern/Central/Western
 *   GET /api/stats/gender     — { gender: count }
 *   GET /api/stats/summary    — everything at once (heavier query)
 */
import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

const REGION_MAP = {
  "Northern": ["Abim","Adjumani","Agago","Alebtong","Amolatar","Amudat","Amuru","Apac","Arua","Arua City","Dokolo","Gulu","Gulu City","Kaabong","Kitgum","Koboko","Kole","Kotido","Lamwo","Lira","Lira City","Maracha","Moroto","Moyo","Nabilatuk","Nakapiripirit","Napak","Nebbi","Nwoya","Obongi","Omoro","Otuke","Oyam","Pader","Pakwach","Yumbe","Zombo"],
  "Eastern": ["Amuria","Budaka","Bududa","Bugiri","Bugweri","Bukedea","Bukwo","Bulambuli","Busia","Butaleja","Butebo","Buyende","Iganga","Jinja","Jinja City","Kabramaidio","Kaliro","Kamuli","Kapchorwa","Katakwi","Kibuku","Kumi","Kween","Luuka","Manafwa","Mayuge","Mbale","Mbale City","Namayingo","Namisindwa","Namutumba","Ngora","Pallisa","Serere","Sironko","Soroti","Soroti City","Tororo"],
  "Central": ["Buikwe","Bukomansimbi","Butambala","Buvuma","Gomba","Kalangala","Kalungu","Kampala","Kasanda","Kayunga","Kiboga","Kyankwanzi","Kyotera","Luwero","Lwengo","Lyantonde","Masaka","Masaka City","Mityana","Mpigi","Mubende","Mukono","Nakaseke","Nakasongola","Rakai","Sembabule","Wakiso","Wakiso City"],
  "Western": ["Buhweju","Buliisa","Bundibugyo","Bunyangabu","Bushenyi","Hoima","Hoima City","Ibanda","Isingiro","Kabale","Kabarole","Kagadi","Kakumiro","Kamwenge","Kanungu","Kasese","Kazo","Kibaale","Kikuube","Kiruhura","Kiryandongo","Kisoro","Kitagwenda","Kyegegwa","Kyenjojo","Masindi","Masindi City","Mbarara","Mbarara City","Mitooma","Ntoroko","Ntungamo","Rubanda","Rubirizi","Rukiga","Rukungiri","Rwampara","Sheema"],
};

const DISTRICT_TO_REGION = {};
for (const region of Object.keys(REGION_MAP)) {
  for (const d of REGION_MAP[region]) {
    DISTRICT_TO_REGION[d] = region;
  }
}

// GET /api/stats — public summary
router.get("/", async function(_req, res, next) {
  try {
    const [members, endorsements, cases, districtsRaw, audit] = await Promise.all([
      prisma.member.count(),
      prisma.endorsement.count(),
      prisma.corruptionReport.count(),
      prisma.member.findMany({ select: { location: true }, distinct: ["location"] }),
      prisma.auditLog.count(),
    ]);

    res.json({
      members: members,
      endorsements: endorsements,
      districts: districtsRaw.length,
      cases: cases,
      audits: audit,
      asOf: new Date().toISOString(),
      meta: {
        source: "live-database",
        database: "neon-postgres",
        note: "Real-time counts from the authoritative database. No hardcoded values.",
      },
    });
  } catch (err) { next(err); }
});

// GET /api/stats/districts — { district: count, ... }
router.get("/districts", async function(_req, res, next) {
  try {
    const grouped = await prisma.endorsement.groupBy({
      by: ["district"],
      _count: { _all: true },
    });

    const districts = {};
    let total = 0;
    for (const g of grouped) {
      districts[g.district] = g._count._all;
      total += g._count._all;
    }

    res.json({
      districts: districts,
      districtCount: Object.keys(districts).length,
      total: total,
      asOf: new Date().toISOString(),
    });
  } catch (err) { next(err); }
});

// GET /api/stats/regions — { Northern, Eastern, Central, Western }
router.get("/regions", async function(_req, res, next) {
  try {
    const grouped = await prisma.endorsement.groupBy({
      by: ["district"],
      _count: { _all: true },
    });

    const regions = { Northern: 0, Eastern: 0, Central: 0, Western: 0, Unspecified: 0 };
    let total = 0;
    for (const g of grouped) {
      const region = DISTRICT_TO_REGION[g.district] || "Unspecified";
      regions[region] = (regions[region] || 0) + g._count._all;
      total += g._count._all;
    }

    res.json({
      regions: regions,
      total: total,
      asOf: new Date().toISOString(),
    });
  } catch (err) { next(err); }
});

// GET /api/stats/gender — { female, male, unspecified }
router.get("/gender", async function(_req, res, next) {
  try {
    const grouped = await prisma.endorsement.groupBy({
      by: ["gender"],
      _count: { _all: true },
    });

    const gender = { female: 0, male: 0, unspecified: 0 };
    let total = 0;
    for (const g of grouped) {
      const key = g.gender || "unspecified";
      gender[key] = (gender[key] || 0) + g._count._all;
      total += g._count._all;
    }

    res.json({
      gender: gender,
      total: total,
      asOf: new Date().toISOString(),
    });
  } catch (err) { next(err); }
});

// GET /api/stats/summary — everything at once
router.get("/summary", async function(_req, res, next) {
  try {
    const [members, cases] = await Promise.all([
      prisma.member.count(),
      prisma.corruptionReport.count(),
    ]);
    const grouped = await prisma.endorsement.groupBy({
      by: ["district", "gender"],
      _count: { _all: true },
    });

    const byDistrict = {};
    const byRegion = { Northern: 0, Eastern: 0, Central: 0, Western: 0, Unspecified: 0 };
    const byGender = { female: 0, male: 0, unspecified: 0 };
    let totalEndorsements = 0;

    for (const g of grouped) {
      const count = g._count._all;
      totalEndorsements += count;
      byDistrict[g.district] = (byDistrict[g.district] || 0) + count;
      const region = DISTRICT_TO_REGION[g.district] || "Unspecified";
      byRegion[region] += count;
      const gk = g.gender || "unspecified";
      byGender[gk] = (byGender[gk] || 0) + count;
    }

    res.json({
      members: members,
      endorsements: totalEndorsements,
      cases: cases,
      byDistrict: byDistrict,
      byRegion: byRegion,
      byGender: byGender,
      districtCount: Object.keys(byDistrict).length,
      asOf: new Date().toISOString(),
    });
  } catch (err) { next(err); }
});

export default router;