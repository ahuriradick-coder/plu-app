import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requirePermission } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth);
router.get("/", requirePermission("prosecution:read"), async function(_req, res, next) {
  try {
    const cases = await prisma.corruptionReport.findMany({
      where: { stage: { in: ["PROSECUTION","COURT"] } },
      orderBy: { createdAt: "asc" },
      take: 100,
    });
    res.json({ cases: cases, count: cases.length });
  } catch (err) { next(err); }
});
export default router;