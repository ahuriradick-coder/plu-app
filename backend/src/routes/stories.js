import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();
router.get("/", async (_req, res) => {
  const stories = await prisma.story.findMany({ take: 20, orderBy: { createdAt: "desc" } });
  res.json({ stories });
});
router.post("/", requireAuth, async (req, res) => {
  const s = await prisma.story.create({ data: { ...req.body, authorId: req.user.id } });
  res.json({ ok: true, story: s });
});
export default router;