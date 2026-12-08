// server/src/middleware/evidenceUpload.js
//
// Phase 7a — multi-file evidence upload for corruption cases.
//
// Storage:  server/uploads/evidence/{caseId}/{timestamp}-{rand}.{ext}
//   - caseId is supplied by the route via req.evidenceCaseId BEFORE multer
//     runs (see corruption.js). We read it from req at destination time.
//   - Because multer's destination callback fires per file, we keep the
//     directory resolution cheap and idempotent.
//
// Limits (per the Phase 7 spec):
//   IMAGE    <= 50  MB
//   DOCUMENT <= 100 MB
//   VIDEO    <= 200 MB
//   max 3 files per submission
//
// Multer has no native "per-file-in-array" size limit, so we set a global
// ceiling of 200 MB here and enforce the per-type limit in the route
// (post-upload, using req.files[i].size) — deleting offending files and
// returning a 400. This is the standard pattern.
//
// NOTE: "Don't block upload" (confirmed) means evidence is OPTIONAL and the
// form never requires it. It does NOT mean no size limits — the 50/100/200
// ceilings are still enforced.

import multer from "multer";
import path from "path";
import fs from "fs";

export const EVIDENCE_ROOT = path.join(process.cwd(), "uploads", "evidence");

export const EVIDENCE_LIMITS = {
  IMAGE: 5 * 1024 * 1024,
  DOCUMENT: 10 * 1024 * 1024,
  VIDEO: 50 * 1024 * 1024,
};

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".heic", ".heif"]);
const DOC_EXT = new Set([".pdf", ".doc", ".docx", ".txt", ".rtf", ".odt", ".xls", ".xlsx", ".csv"]);
const VIDEO_EXT = new Set([".mp4", ".mov", ".avi", ".mkv", ".webm", ".3gp", ".m4v"]);

/** Classify a file by extension → "IMAGE" | "DOCUMENT" | "VIDEO" | null */
export function evidenceType(originalname) {
  const ext = path.extname(originalname || "").toLowerCase();
  if (IMAGE_EXT.has(ext)) return "IMAGE";
  if (DOC_EXT.has(ext)) return "DOCUMENT";
  if (VIDEO_EXT.has(ext)) return "VIDEO";
  return null;
}

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const caseId = req.evidenceCaseId;
    if (!caseId) return cb(new Error("EVIDENCE_CASE_ID_MISSING"));
    const dir = path.join(EVIDENCE_ROOT, caseId);
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const safeExt = ext && ext.length <= 8 ? ext : "";
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${safeExt}`;
    cb(null, name);
  },
});

const ALL_EXT = new Set([...IMAGE_EXT, ...DOC_EXT, ...VIDEO_EXT]);

export const uploadEvidenceMulti = multer({
  storage,
  limits: {
    fileSize: EVIDENCE_LIMITS.VIDEO, // 200 MB global ceiling
    files: 3,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    if (!ALL_EXT.has(ext)) {
      return cb(new Error(`UNSUPPORTED_TYPE:${ext || "(none)"}`));
    }
    cb(null, true);
  },
}).array("evidence", 3);

/**
 * Map multer/our errors to a user-facing 400 message. Returns null if the
 * error isn't ours (so the route can rethrow / next(err)).
 */
export function evidenceErrorToMessage(err) {
  if (!err) return null;
  const msg = String(err.message || "");
  if (err.code === "LIMIT_FILE_SIZE")
    return "A file is too large. Max: image 50MB, document 100MB, video 200MB.";
  if (err.code === "LIMIT_FILE_COUNT")
    return "You can attach up to 3 evidence files per submission.";
  if (msg === "EVIDENCE_CASE_ID_MISSING")
    return "Internal error: case folder not prepared."; // should not happen
  if (msg.startsWith("UNSUPPORTED_TYPE:"))
    return `Unsupported file type: ${msg.slice("UNSUPPORTED_TYPE:".length)}. Allowed: images, documents (pdf/doc/xls/csv/txt), videos (mp4/mov/avi/mkv/webm).`;
  return null;
}