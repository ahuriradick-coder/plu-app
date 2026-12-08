import { verifyLimiter } from "../lib/rate-limits.js";
import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// ---------------------------------------------------------------------------
// Verification endpoint — STRICT PO/PC ONLY
//
// Per institutional policy:
//   - Verification identifiers are PC numbers (cadres) and PO numbers (officers)
//   - NIN, phone, email, alternate phone are NEVER accepted as identifiers
//   - Enforced here at the API boundary, not only in the UI
//
// Response contract unchanged from prior version so the frontend keeps working:
//   { found: false }
//   { found: true, type: "CADRE",   member:  {...} }
//   { found: true, type: "OFFICER", officer: {...} }
//   { found: true, type: "DUAL",    member:  {...}, officer: {...} }
// ---------------------------------------------------------------------------

const PC_PATTERN = /^PC-\d{4,}$/i;
const PO_PATTERN = /^PO-\d{4,}$/i;

function normalizeIdentifier(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/\s+/g, "").toUpperCase();
  if (!trimmed) return null;
  if (PC_PATTERN.test(trimmed)) return { kind: "PC", value: trimmed };
  if (PO_PATTERN.test(trimmed)) return { kind: "PO", value: trimmed };
  return { kind: "INVALID", value: trimmed };
}

function sanitizeMember(m) {
  if (!m) return null;
  return {
    pcNumber: m.pcNumber,
    name: m.name,
    status: m.status,
    photoPath: m.photoPath || null,
    pathway: m.pathway || null,
    region: m.region || null,
    location: m.location || null,
    subCounty: m.subCounty || null,
    createdAt: m.createdAt,
    role: m.role || "CADRE",
  };
}

function sanitizeOfficer(o) {
  if (!o) return null;
  return {
    poNumber: o.poNumber,
    name: o.name,
    role: o.role || null,
    status: o.status,
    photoPath: o.photoPath || null,
    region: o.region || null,
    location: o.location || null,
  };
}

router.get("/:identifier", verifyLimiter, async (req, res, next) => {
  try {
    const parsed = normalizeIdentifier(req.params.identifier);
    if (!parsed || parsed.kind === "INVALID") {
      return res.json({ found: false });
    }

    let member = null;
    let officer = null;

    if (parsed.kind === "PC") {
      member = await prisma.member.findUnique({
        where: { pcNumber: parsed.value },
      });
      if (member && (member.role === "OFFICER" || member.role === "DUAL")) {
        officer = await prisma.patrioticOfficer.findFirst({
          where: { linkedMemberId: member.id },
        });
      }
    }

    if (parsed.kind === "PO") {
      officer = await prisma.patrioticOfficer.findUnique({
        where: { poNumber: parsed.value },
      });
      if (officer && officer.linkedMemberId) {
        member = await prisma.member.findUnique({
          where: { id: officer.linkedMemberId },
        });
      }
    }

    if (member && officer) {
      return res.json({
        found: true,
        type: "DUAL",
        member: sanitizeMember(member),
        officer: sanitizeOfficer(officer),
      });
    }
    if (member) {
      return res.json({
        found: true,
        type: "CADRE",
        member: sanitizeMember(member),
      });
    }
    if (officer) {
      return res.json({
        found: true,
        type: "OFFICER",
        officer: sanitizeOfficer(officer),
      });
    }
    return res.json({ found: false });
  } catch (err) {
    next(err);
  }
});

export default router;
