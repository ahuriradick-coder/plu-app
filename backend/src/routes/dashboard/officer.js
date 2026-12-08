import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requireAnyRole } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth, requireAnyRole("OFFICER","ADMIN","SUPER_ADMIN"));
router.get("/", async function(req, res, next) {
  try {
    const officer = await prisma.patrioticOfficer.findFirst({ where: { linkedMemberId: req.member.id } });
    let membersInRegion = 0;
    if (officer && officer.region) {
      membersInRegion = await prisma.member.count({ where: { region: officer.region } });
    }
    res.json({ officer: officer, membersInRegion: membersInRegion });
  } catch (err) { next(err); }
});
export default router;