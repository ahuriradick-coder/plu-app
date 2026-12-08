import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
const router = Router();
router.use(requireAuth);
router.get("/", async function(req, res, next) {
  try {
    const profile = await prisma.member.findUnique({
      where: { id: req.member.id },
      select: { pcNumber:true, name:true, status:true, role:true, location:true, region:true, photoPath:true, createdAt:true },
    });
    const endorsementCount = await prisma.endorsement.count({ where: { memberId: req.member.id } });
    res.json({ profile: profile, endorsementCount: endorsementCount });
  } catch (err) { next(err); }
});
export default router;