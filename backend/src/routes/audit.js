import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { requireCapability } from "../middleware/auth.js";

const router = Router();

// Audit log is admin-only
router.use(requireAuth, requireCapability("isAdmin"));

router.get("/recent", async (_req, res) => {
  const entries = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  res.json({ entries });
});

export default router;