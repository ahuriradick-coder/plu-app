import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

// GET /api/notifications/preferences
router.get("/preferences", async function(req, res, next) {
  try {
    let prefs = await prisma.notificationPreference.findUnique({ where: { memberId: req.member.id } });
    if (!prefs) {
      prefs = await prisma.notificationPreference.create({ data: { memberId: req.member.id } });
    }
    res.json(prefs);
  } catch (err) { next(err); }
});

// PATCH /api/notifications/preferences
router.patch("/preferences", async function(req, res, next) {
  try {
    const { email, push, sms } = req.body;
    const data = {};
    if (typeof email === "boolean") data.email = email;
    if (typeof push === "boolean") data.push = push;
    if (typeof sms === "boolean") data.sms = sms;
    if (Object.keys(data).length === 0) return res.status(400).json({ error: "No valid fields" });

    const prefs = await prisma.notificationPreference.upsert({
      where: { memberId: req.member.id },
      update: data,
      create: Object.assign({ memberId: req.member.id }, data),
    });
    res.json(prefs);
  } catch (err) { next(err); }
});

// GET /api/notifications/history — own notification log
router.get("/history", async function(req, res, next) {
  try {
    const logs = await prisma.notificationLog.findMany({
      where: { memberId: req.member.id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true, channel: true, event: true, subject: true,
        status: true, createdAt: true,
      },
    });
    res.json({ logs: logs, count: logs.length });
  } catch (err) { next(err); }
});

export default router;