import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, requirePermission("review"), async (_req, res) => {
  const pending = await prisma.member.findMany({
    where: { photoUrl: { not: null }, photoApproved: false },
    select: { id: true, fullName: true, pcNo: true, photoUrl: true, createdAt: true },
    take: 100, orderBy: { createdAt: "desc" },
  });
  res.json({ pending, count: pending.length });
});

router.post("/:id/approve", requireAuth, requirePermission("review"), async (req, res) => {
  const m = await prisma.member.update({
    where: { id: req.params.id },
    data: { photoApproved: true },
  });
  res.json({ ok: true, member: { id: m.id, photoApproved: true } });
});

router.post("/:id/reject", requireAuth, requirePermission("review"), async (req, res) => {
  const m = await prisma.member.update({
    where: { id: req.params.id },
    data: { photoUrl: null, photoApproved: false },
  });
  res.json({ ok: true, member: { id: m.id, photoUrl: null } });
});

export default router;