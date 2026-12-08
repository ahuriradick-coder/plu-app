/**
 * NIN encryption at rest — AES-256-GCM.
 *
 * Encrypted values are prefixed with "v1:" so we can identify them in the DB.
 * Plaintext (non-prefixed) values are returned as-is by decrypt() for backward
 * compatibility during rollout — existing plaintext NINs still work.
 *
 * Key derives from NIN_HASH_SECRET (already 32+ bytes). If the secret changes,
 * all existing encrypted NINs become unreadable — treat the secret as permanent.
 */
import crypto from "node:crypto";

const PREFIX = "v1:";
const ALG = "aes-256-gcm";

function key() {
  const secret = process.env.NIN_HASH_SECRET || "dev-insecure-please-set";
  // Derive a 32-byte key deterministically from the secret
  return crypto.createHash("sha256").update(secret).digest();
}

export function encryptNin(plaintext) {
  if (!plaintext || typeof plaintext !== "string") return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALG, key(), iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  // Format: v1:<iv_b64>:<tag_b64>:<ciphertext_b64>
  return PREFIX + iv.toString("base64") + ":" + tag.toString("base64") + ":" + encrypted.toString("base64");
}

export function decryptNin(stored) {
  if (!stored) return null;
  if (typeof stored !== "string") return null;
  // Plaintext (legacy) — return as-is
  if (!stored.startsWith(PREFIX)) return stored;

  try {
    const parts = stored.slice(PREFIX.length).split(":");
    if (parts.length !== 3) return null;
    const iv = Buffer.from(parts[0], "base64");
    const tag = Buffer.from(parts[1], "base64");
    const ciphertext = Buffer.from(parts[2], "base64");
    const decipher = crypto.createDecipheriv(ALG, key(), iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return decrypted.toString("utf8");
  } catch (e) {
    // Tampered or wrong key — return null (safer than throwing)
    return null;
  }
}