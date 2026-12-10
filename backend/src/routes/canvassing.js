import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.get("/", requireAuth, async (_req, res) => {
  const contacts = await prisma.canvassContact.findMany({ take: 100 });
  res.json({ contacts });
});

router.post("/", requireAuth, async (req, res) => {
  const c = await prisma.canvassContact.create({ data: { ...req.body, addedBy: req.user.id } });
  res.json({ ok: true, contact: c });
});

export default router;