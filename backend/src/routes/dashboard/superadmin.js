import { Router } from "express";
import prisma from "../../lib/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
import { requireAnyRole } from "../../middleware/permissions.js";
const router = Router();
router.use(requireAuth, requireAnyRole("SUPER_ADMIN"));
router.get("/", async function(_req, res, next) {
  try {
    const roles = await prisma.role.count();
    const permissions = await prisma.permission.count();
    const userRoles = await prisma.userRole.count();
    const recentAudit = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
    res.json({ roles: roles, permissions: permissions, userRoles: userRoles, recentAudit: recentAudit });
  } catch (err) { next(err); }
});
export default router;