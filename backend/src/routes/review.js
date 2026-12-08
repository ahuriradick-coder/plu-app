import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth, requireCapability } from "../middleware/auth.js";
import { writeAudit } from "../lib/audit.js";
import { notify } from "../lib/notifications.js";
import { idempotent } from "../lib/idempotency.js";

const router = Router();

router.get("/queue", requireAuth, requireCapability("isReviewer"), async (_req, res) => {
  const records = await prisma.member.findMany({
    where: { status: "TENTATIVE" },
    select: {
      id: true, pcNumber: true, name: true, phone: true, location: true,
      assistedBy: true, createdAt: true,
    },
    orderBy: { createdAt: "asc" },
  });
  res.json({ records });
});

router.get("/whoami", requireAuth, async (req, res) => {
  res.json({
    id: req.member.id,
    pcNumber: req.member.pcNumber,
    isReviewer: Boolean(req.member.isReviewer),
  });
});
router.get("/:id", requireAuth, requireCapability("isReviewer"), async (req, res) => {
  const record = await prisma.member.findUnique({
    where: { id: req.params.id },
    include: {
      reviewsReceived: {
        include: { reviewer: { select: { pcNumber: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!record) return res.status(404).json({ error: "Not found" });
  const { pinHash, resetToken, resetExpires, ...safe } = record;
  res.json({ record: safe });
});

router.post("/:id/decision", requireAuth, requireCapability("isReviewer"), idempotent,async (req, res) => {
  const { decision, reason } = req.body;
  if (!["APPROVED", "REJECTED", "INFO_REQUESTED"].includes(decision)) {
    return res.status(400).json({ error: "Invalid decision" });
  }
  const member = await prisma.member.findUnique({ where: { id: req.params.id } });
  if (!member) return res.status(404).json({ error: "Not found" });

  const newStatus = decision === "APPROVED" ? "ACTIVE"
                  : decision === "REJECTED" ? "REJECTED"
                  : "TENTATIVE";

  await prisma.$transaction([
    prisma.member.update({ where: { id: member.id }, data: { status: newStatus } }),
    prisma.reviewDecision.create({
      data: { memberId: member.id, reviewerId: req.member.id, decision, reason: reason || null },
    }),
  ]);

  await writeAudit({
    action: `REVIEW_${decision}`,
    actorPc: req.member.pcNumber,
    targetPc: member.pcNumber,
    meta: { reason: reason || null },
  });
    try {
      const notifEvent = decision === "APPROVED" ? "REGISTRATION_APPROVED" : (decision === "REJECTED" ? "REGISTRATION_REJECTED" : null);
      if (notifEvent) {
        await notify(notifEvent, member, {
          name: member.name,
          pcNumber: member.pcNumber,
          reason: reason || null,
        });
      }
    } catch (e) { console.error("notify failed:", e.message); }

  const __resp = { ok: true, status: newStatus };
  if (res.locals.storeIdempotent) await res.locals.storeIdempotent(__resp);
  res.json(__resp);
});


// ── ID photo approval routes ──────────────────────────────
router.get("/photos/queue", requireAuth, requireCapability("isReviewer"), async (_req, res) => {
  const records = await prisma.member.findMany({
    where: { photoStatus: "PENDING", photoPath: { not: null } },
    select: {
      id: true, pcNumber: true, name: true, photoPath: true,
      status: true, createdAt: true,
    },
    orderBy: { createdAt: "asc" },
    take: 100,
  });
  res.json({ records });
});

router.post("/:id/photo/approve", requireAuth, requireCapability("isReviewer"), async (req, res, next) => {
  try {
    const member = await prisma.member.findUnique({ where: { id: req.params.id } });
    if (!member) return res.status(404).json({ error: "Member not found" });
    if (!member.photoPath) return res.status(400).json({ error: "Member has no photo" });
    await prisma.member.update({
      where: { id: member.id },
      data: { photoStatus: "APPROVED", photoRejectionReason: null },
    });
    await writeAudit({
      action: "PHOTO_APPROVED",
      actorPc: req.member.pcNumber,
      targetPc: member.pcNumber,
      meta: {},
    });
    res.json({ ok: true, photoStatus: "APPROVED" });
  } catch (err) { next(err); }
});

router.post("/:id/photo/reject", requireAuth, requireCapability("isReviewer"), async (req, res, next) => {
  try {
    const { reason } = req.body || {};
    if (!reason || String(reason).trim().length < 5) {
      return res.status(400).json({ error: "Rejection reason is required (min 5 chars)" });
    }
    const member = await prisma.member.findUnique({ where: { id: req.params.id } });
    if (!member) return res.status(404).json({ error: "Member not found" });
    await prisma.member.update({
      where: { id: member.id },
      data: { photoStatus: "REJECTED", photoRejectionReason: String(reason).trim() },
    });
    await writeAudit({
      action: "PHOTO_REJECTED",
      actorPc: req.member.pcNumber,
      targetPc: member.pcNumber,
      meta: { reason: String(reason).trim() },
    });
    res.json({ ok: true, photoStatus: "REJECTED" });
  } catch (err) { next(err); }
});

export default router;


