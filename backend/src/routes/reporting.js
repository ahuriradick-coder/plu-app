// server/src/routes/reporting.js
//
// Reviewer reporting dashboard (isReviewer gate).
//
// 8a fix: corruption breakdown now groups on `stage` (Phase 7's authority),
// not the legacy `status` field which Phase 7 stopped writing. Adds byVerdict.
// Shape otherwise unchanged so reporting/Dashboard.jsx keeps working.

import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth, requireCapability } from "../middleware/auth.js";

const router = Router();

router.get("/dashboard", requireAuth, requireCapability("isReviewer"), async (_req, res) => {
  const [
    memberTotal,
    memberByStatus,
    endorsementTotal,
    corruptionTotal,
    corruptionByStage,
    corruptionByCategory,
    corruptionByVerdict,
    districtCounts,
    recentAudit,
  ] = await Promise.all([
    prisma.member.count(),
    prisma.member.groupBy({ by: ["status"], _count: true }),
    prisma.endorsement.count(),
    prisma.corruptionReport.count(),
    prisma.corruptionReport.groupBy({ by: ["stage"], _count: { _all: true } }),
    prisma.corruptionReport.groupBy({ by: ["category"], _count: { _all: true } }),
    prisma.corruptionReport.groupBy({ by: ["verdict"], _count: { _all: true } }),
    prisma.member.groupBy({
      by: ["location"],
      _count: true,
      orderBy: { _count: { location: "desc" } },
      take: 10,
    }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  res.json({
    members: {
      total: memberTotal,
      byStatus: memberByStatus.map((r) => ({ status: r.status, count: r._count })),
    },
    endorsements: { total: endorsementTotal },
    corruption: {
      total: corruptionTotal,
      byStage: corruptionByStage.map((r) => ({ stage: r.stage, count: r._count._all })),
      byCategory: corruptionByCategory.map((r) => ({ category: r.category, count: r._count._all })),
      byVerdict: corruptionByVerdict
        .filter((r) => r.verdict)
        .map((r) => ({ verdict: r.verdict, count: r._count._all })),
      byStatus: [],
    },
    districts: districtCounts.map((r) => ({ location: r.location, count: r._count })),
    recentAudit,
  });
});

export default router;