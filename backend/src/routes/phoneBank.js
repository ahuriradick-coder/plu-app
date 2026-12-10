import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (_req, res) => {
  const calls = await prisma.phoneBankCall.findMany({ take: 100 });
  res.json({ calls });
});

router.post("/", requireAuth, async (req, res) => {
  const c = await prisma.phoneBankCall.create({ data: { ...req.body, callerId: req.user.id } });
  res.json({ ok: true, call: c });
});

export default router;