import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.get("/candidates", requireAuth, async (_req, res) => {
  const c = await prisma.member.findMany({
    where: { isCandidate: true },
    select: { id: true, fullName: true, pcNo: true, photoUrl: true, manifesto: true },
  });
  res.json({ candidates: c });
});

router.post("/vote", requireAuth, async (req, res) => {
  const { candidateId, position } = req.body;
  const existing = await prisma.electionVote.findFirst({
    where: { voterId: req.user.id, position }
  });
  if (existing) return res.status(409).json({ error: "Already voted for this position" });
  const v = await prisma.electionVote.create({
    data: { voterId: req.user.id, candidateId, position }
  });
  res.json({ ok: true, vote: v });
});

export default router;