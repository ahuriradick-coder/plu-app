import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requirePermission } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth);
router.get("/", requirePermission("review:read"), async function(_req, res, next) {
  try {
    const queue = await prisma.member.findMany({
      where: { status: "TENTATIVE" },
      select: { id:true, pcNumber:true, name:true, location:true, createdAt:true },
      orderBy: { createdAt: "asc" },
    });
    res.json({ queue: queue, count: queue.length });
  } catch (err) { next(err); }
});
export default router;