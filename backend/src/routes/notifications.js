import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth, requireCapability } from "../middleware/auth.js";

const router = Router();

// GET /api/notifications - current user's notifications
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const list = await prisma.notification.findMany({
      where: { memberId: req.member.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    res.json({ notifications: list });
  } catch (e) { next(e); }
});

// GET /api/notifications/unread-count
router.get("/unread-count", requireAuth, async (req, res, next) => {
  try {
    const count = await prisma.notification.count({
      where: { memberId: req.member.id, readAt: null },
    });
    res.json({ count });
  } catch (e) { next(e); }
});

// POST /api/notifications/:id/read - mark as read
router.post("/:id/read", requireAuth, async (req, res, next) => {
  try {
    await prisma.notification.updateMany({
      where: { id: req.params.id, memberId: req.member.id },
      data: { readAt: new Date() },
    });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

// POST /api/notifications/read-all
router.post("/read-all", requireAuth, async (req, res, next) => {
  try {
    await prisma.notification.updateMany({
      where: { memberId: req.member.id, readAt: null },
      data: { readAt: new Date() },
    });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

// ============ ADMIN ============

// GET /api/notifications/admin/all - all alerts (admin)
router.get("/admin/all", requireAuth, requireCapability("isAdmin"), async (req, res, next) => {
  try {
    const alerts = await prisma.broadcastAlert.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    res.json({ alerts });
  } catch (e) { next(e); }
});

// POST /api/notifications/admin/broadcast - create broadcast alert
router.post("/admin/broadcast", requireAuth, requireCapability("isAdmin"), async (req, res, next) => {
  try {
    const { title, body, severity, category, targetLevel, targetRegion, targetDistrict } = req.body;
    if (!title || !body) {
      return res.status(400).json({ error: "title and body required" });
    }
    const alert = await prisma.broadcastAlert.create({
      data: {
        title,
        body,
        severity: severity || "info",
        category: category || "announcement",
        targetLevel: targetLevel || "all",
        targetRegion: targetRegion || null,
        targetDistrict: targetDistrict || null,
        createdById: req.member.id,
      },
    });

    // Fan out to matching members
    const memberFilter: any = { status: "ACTIVE" };
    if (targetLevel === "region" && targetRegion) memberFilter.region = targetRegion;
    if (targetLevel === "district" && targetDistrict) memberFilter.location = targetDistrict;

    const targets = await prisma.member.findMany({
      where: memberFilter,
      select: { id: true },
    });

    if (targets.length > 0) {
      await prisma.notification.createMany({
        data: targets.map(m => ({
          memberId: m.id,
          title,
          body,
          severity: severity || "info",
          category: category || "announcement",
          alertId: alert.id,
        })),
      });
    }

    res.status(201).json({ alert, fanout: targets.length });
  } catch (e) { next(e); }
});

// DELETE /api/notifications/admin/:id
router.delete("/admin/:id", requireAuth, requireCapability("isAdmin"), async (req, res, next) => {
  try {
    await prisma.broadcastAlert.delete({ where: { id: req.params.id } });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default router;