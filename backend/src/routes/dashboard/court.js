import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requirePermission } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth);
router.get("/", requirePermission("court:read"), async function(_req, res, next) {
  try {
    const cases = await prisma.corruptionReport.findMany({
      where: { stage: { in: ["COURT","VERDICT","CLOSED"] } },
      orderBy: { updatedAt: "desc" },
      take: 100,
    });
    res.json({ cases: cases, count: cases.length });
  } catch (err) { next(err); }
});
export default router;