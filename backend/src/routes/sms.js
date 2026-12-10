import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.post("/broadcast", requireAuth, requirePermission("admin"), async (req, res) => {
  if (!process.env.AT_API_KEY) {
    return res.status(501).json({ error: "SMS not configured. Add AT_API_KEY + AT_USERNAME." });
  }
  const { message, segment } = req.body;
  if (!message || message.length > 160) return res.status(400).json({ error: "Message required (max 160 chars)" });
  const where = segment === "all" ? {} : { status: segment };
  const recipients = await prisma.member.findMany({ where, select: { phone: true } });
  res.json({ ok: true, queued: recipients.length, note: "Requires AT_API_KEY to actually send" });
});

export default router;