/**
 * Photo upload middleware â€” magic-byte validated.
 * Rejects files whose actual content is not a real image, regardless of extension.
 */
import multer from "multer";
import path from "path";
import fs from "fs";
import { isAllowedImage } from "../lib/magic.js";

const uploadDir = path.join(process.cwd(), "uploads", "photos");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const name = `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, name);
  },
});

const ALLOWED = [".jpg", ".jpeg", ".png", ".webp"];
const MAX_BYTES = 5 * 1024 * 1024;

const multerUpload = multer({
  storage,
  limits: { fileSize: MAX_BYTES },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED.includes(ext)) {
      return cb(new Error(`Only ${ALLOWED.join(", ")} allowed`));
    }
    cb(null, true);
  },
}).single("photo");

export function uploadPhoto(req, res, next) {
  multerUpload(req, res, function(err) {
    if (err) return next(err);
    // Magic-byte check after file lands on disk
    if (req.file) {
      if (!isAllowedImage(req.file.path)) {
        try { fs.unlinkSync(req.file.path); } catch (e) {}
        return res.status(400).json({ error: "File content is not a valid image (magic-byte check failed)" });
      }
    }
    next();
  });
}