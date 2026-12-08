/**
 * Magic-byte file type detection — no external dependency.
 * Returns one of: "jpeg", "png", "webp", "gif", "pdf", "zip", "unknown"
 *
 * Used to reject uploads that claim .jpg but are actually .exe.
 */
import fs from "node:fs";

const SIGNATURES = {
  jpeg: [[0xFF, 0xD8, 0xFF]],
  png:  [[0x89, 0x50, 0x4E, 0x47]],
  gif:  [[0x47, 0x49, 0x46, 0x38]],
  webp: [[0x52, 0x49, 0x46, 0x46]],  // RIFF....WEBP — second check for WEBP
  pdf:  [[0x25, 0x50, 0x44, 0x46]],  // %PDF
  zip:  [[0x50, 0x4B, 0x03, 0x04]],  // docx/xlsx are zip-based
};

export function detectFileType(filepath) {
  try {
    const buf = Buffer.alloc(12);
    const fd = fs.openSync(filepath, "r");
    fs.readSync(fd, buf, 0, 12, 0);
    fs.closeSync(fd);

    if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return "jpeg";
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) return "png";
    if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return "gif";
    if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46
        && buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) return "webp";
    if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) return "pdf";
    if (buf[0] === 0x50 && buf[1] === 0x4B && buf[2] === 0x03 && buf[3] === 0x04) return "zip";

    return "unknown";
  } catch (e) {
    return "error";
  }
}

const ALLOWED_IMAGE = ["jpeg", "png", "webp", "gif"];
const ALLOWED_DOCUMENT = ["pdf", "zip"];

export function isAllowedImage(filepath) {
  return ALLOWED_IMAGE.indexOf(detectFileType(filepath)) !== -1;
}

export function isAllowedDocument(filepath) {
  return ALLOWED_DOCUMENT.indexOf(detectFileType(filepath)) !== -1;
}