import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import prisma from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { uploadPhoto } from "../middleware/photoUpload.js";
import { deleteUpload } from "../lib/uploads.js";
import { idempotent } from "../lib/idempotency.js";
import { writeAudit } from "../lib/audit.js";

const router = Router();
const PHOTOS_DIR = path.resolve(process.cwd(), "uploads", "photos");

function handlePhotoUpload(req, res, next) {
  uploadPhoto(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || "Invalid photo upload" });
    }
    next();
  });
}

async function saveBase64Photo(dataUrl) {
  if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) return null;
  const match = dataUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/);
  if (!match) return null;
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const buf = Buffer.from(match[2], "base64");
  await fs.mkdir(PHOTOS_DIR, { recursive: true });
  const filename = `photo-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  await fs.writeFile(path.join(PHOTOS_DIR, filename), buf);
  return `/uploads/photos/${filename}`;
}

router.post("/photo", requireAuth, idempotent, handlePhotoUpload, async (req, res, next) => {
  try {
    const member = req.member;
    let newPhotoPath = null;

    if (req.file) {
      newPhotoPath = `/uploads/photos/${req.file.filename}`;
    } else if (typeof req.body?.photo === "string") {
      newPhotoPath = await saveBase64Photo(req.body.photo);
    }

    if (!newPhotoPath) {
      return res.status(400).json({ error: "No photo provided" });
    }

    if (member.photoPath) {
      await deleteUpload(member.photoPath);
    }

    const updated = await prisma.member.update({
      where: { id: member.id },
      data: { photoPath: newPhotoPath },
      select: {
        id: true,
        pcNumber: true,
        name: true,
        photoPath: true,
        signaturePath: true,
      },
    });

    await writeAudit({
      action: "PHOTO_UPDATED",
      actorPc: member.pcNumber,
      targetPc: member.pcNumber,
      meta: { photoPath: newPhotoPath },
    });

    const body = { ok: true, photoPath: updated.photoPath, member: updated };
    if (res.locals.storeIdempotent) await res.locals.storeIdempotent(body);
    res.json(body);
  } catch (e) {
    next(e);
  }
});

router.delete("/photo", requireAuth, async (req, res, next) => {
  try {
    const member = req.member;
    if (member.photoPath) {
      await deleteUpload(member.photoPath);
      await prisma.member.update({
        where: { id: member.id },
        data: { photoPath: null },
      });
      await writeAudit({
        action: "PHOTO_DELETED",
        actorPc: member.pcNumber,
        targetPc: member.pcNumber,
      });
    }
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

export default router;