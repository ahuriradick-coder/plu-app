import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (_req, res) => {
  const policies = await prisma.retentionPolicy.findMany();
  res.json({ policies });
});

router.post("/", requireAuth, requirePermission("admin"), async (req, res) => {
  const { targetModel, retentionDays } = req.body;
  if (!targetModel || !retentionDays) return res.status(400).json({ error: "targetModel and retentionDays required" });
  const policy = await prisma.retentionPolicy.create({ data: { targetModel, retentionDays } });
  res.json({ ok: true, policy });
});

router.delete("/:id", requireAuth, requirePermission("admin"), async (req, res) => {
  await prisma.retentionPolicy.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

export default router;