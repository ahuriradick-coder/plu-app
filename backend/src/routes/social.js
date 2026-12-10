import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();
router.get("/", async (_req, res) => {
  const posts = await prisma.socialPost.findMany({ take: 20, orderBy: { createdAt: "desc" } });
  res.json({ posts });
});
router.post("/", requireAuth, async (req, res) => {
  const p = await prisma.socialPost.create({ data: { ...req.body, authorId: req.user.id } });
  res.json({ ok: true, post: p });
});
export default router;