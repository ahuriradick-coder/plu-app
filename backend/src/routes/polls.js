import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();
router.get("/", async (_req, res) => {
  const polls = await prisma.poll.findMany({ where: { active: true }, include: { options: true } });
  res.json({ polls });
});
router.post("/:id/vote", requireAuth, async (req, res) => {
  const { optionId } = req.body;
  await prisma.pollVote.create({ data: { pollId: req.params.id, optionId, voterId: req.user.id } });
  res.json({ ok: true });
});
export default router;