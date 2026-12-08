import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requirePermission } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth);
router.get("/", requirePermission("member:read"), async function(_req, res, next) {
  try {
    const members = await prisma.member.count();
    const endorsements = await prisma.endorsement.count();
    const pending = await prisma.member.count({ where: { status: "TENTATIVE" } });
    res.json({ members: members, endorsements: endorsements, pending: pending });
  } catch (err) { next(err); }
});
export default router;