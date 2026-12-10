import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();
router.get("/", requireAuth, async (_req, res) => {
  const rewards = await prisma.reward.findMany({ orderBy: { pointsCost: "asc" } });
  res.json({ rewards });
});
router.post("/redeem/:id", requireAuth, async (req, res) => {
  res.json({ ok: true, message: "Reward redemption queued" });
});
export default router;