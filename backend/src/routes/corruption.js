// server/src/routes/corruption.js — Phase 7a/7b/7c/7d (+ CLOSED-toggle)
//
// 7a: POST / (create), GET /stats
// 7b: GET /track/:code (public, stage-aware)
// 7c: GET /list, GET /:id, POST /:id/advance, POST /:id/public-shame,
//     GET /:id/evidence/:evidenceId, GET /:id/evidence-legacy
// 7d: GET /wall (public convictions)
//
// Categories: ANONYMOUS | STRAIGHTFORWARD | PUBLIC
// Stage machine: RECEIVED | LEGAL_REVIEW | INVESTIGATION | PROSECUTION | COURT | VERDICT | CLOSED
//
// Legacy fields status/evidencePath/evidenceNote are left untouched and never
// written here (confirmed). stage + CaseEvidence[] are authoritative.

import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth, requireCapability } from "../middleware/auth.js";
import {
  uploadEvidenceMulti,
  evidenceType,
  evidenceErrorToMessage,
  EVIDENCE_LIMITS,
  EVIDENCE_ROOT,
} from "../middleware/evidenceUpload.js";
import path from "path";
import fs from "fs";
import crypto from "crypto";

const router = Router();

const CATEGORIES = ["ANONYMOUS", "STRAIGHTFORWARD", "PUBLIC"];
const STAGES = [
  "RECEIVED",
  "LEGAL_REVIEW",
  "INVESTIGATION",
  "PROSECUTION",
  "COURT",
  "VERDICT",
  "CLOSED",
];

const LEGAL_DECISIONS = ["ALLEGATION", "INSUFFICIENT"];
const PROSECUTION_OFFICES = ["IGG", "DPP", "OTHER"];
const VERDICTS = ["CONVICTION", "ACQUITTAL", "SETTLED", "DROPPED", "ARBITRATION"];

const NEXT_STAGE = {
  RECEIVED: "LEGAL_REVIEW",
  LEGAL_REVIEW: "INVESTIGATION",
  INVESTIGATION: "PROSECUTION",
  PROSECUTION: "COURT",
  COURT: "VERDICT",
  VERDICT: "CLOSED",
  CLOSED: null,
};

const CODE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function makeTrackingCode() {
  let s = "";
  const bytes = crypto.randomBytes(6);
  for (let i = 0; i < 6; i++) s += CODE_ALPHABET[bytes[i] % 26];
  return "PLU-COR-" + s;
}

async function uniqueTrackingCode() {
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = makeTrackingCode();
    const exists = await prisma.corruptionReport.findUnique({ where: { trackingCode: code } });
    if (!exists) return code;
  }
  return "PLU-COR-" + crypto.randomBytes(3).toString("hex").toUpperCase().slice(0, 6);
}

function validateCreate({ category, description, location, reporterName, reporterPhone, reporterNin, budgetReference, isAnonymous }) {
  const errors = [];

  if (!CATEGORIES.includes(category)) {
    errors.push("category must be one of ANONYMOUS, STRAIGHTFORWARD, PUBLIC");
    return errors;
  }
  if (!description || description.trim().length < 20)
    errors.push("description must be at least 20 characters");
  if (!location || location.trim().length < 2)
    errors.push("location is required");

  if (category === "STRAIGHTFORWARD") {
    if (!reporterName || !reporterName.trim())
      errors.push("reporterName is required for STRAIGHTFORWARD reports");
    if (!reporterPhone || !reporterPhone.trim())
      errors.push("reporterPhone is required for STRAIGHTFORWARD reports");
  }

  if (category === "PUBLIC") {
    if (!budgetReference || !budgetReference.trim())
      errors.push("budgetReference is required for PUBLIC reports");
  }

  return errors;
}

async function writeAudit({ action, actorPc, meta }) {
  try {
    await prisma.auditLog.create({
      data: {
        action,
        actorPc,
        targetPc: null,
        meta: meta ? JSON.stringify(meta) : null,
      },
    });
  } catch (e) {
    console.warn("[audit] write failed:", e?.message);
  }
}

router.post(
  "/",
  (req, _res, next) => {
    req.evidenceCaseId = "tmp-" + crypto.randomBytes(8).toString("hex");
    next();
  },
  uploadEvidenceMulti,
  async (req, res, next) => {
    const tmpCaseId = req.evidenceCaseId;
    const tmpDir = path.join(EVIDENCE_ROOT, tmpCaseId);

    const cleanupTmp = () => {
      try {
        if (fs.existsSync(tmpDir)) fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch { /* best-effort */ }
    };

    try {
      const body = req.body || {};
      const category = String(body.category || "").toUpperCase();
      const description = (body.description || "").trim();
      const location = (body.location || "").trim();
      const region = (body.region || "").trim() || null;
      const reporterName = (body.reporterName || "").trim();
      const reporterPhone = (body.reporterPhone || "").trim();
      const reporterNin = (body.reporterNin || "").trim();
      const budgetReference = (body.budgetReference || "").trim();
      const isAnonymousFlag = String(body.isAnonymous) === "true" || body.isAnonymous === true;
      const evidenceNote = (body.evidenceNote || "").trim();

      const forceAnon = category === "ANONYMOUS" || isAnonymousFlag;

      const errors = validateCreate({
        category, description, location,
        reporterName, reporterPhone, reporterNin,
        budgetReference, isAnonymous: forceAnon,
      });
      if (errors.length) {
        cleanupTmp();
        return res.status(400).json({ error: errors[0], details: errors });
      }

      const files = Array.isArray(req.files) ? req.files : [];
      for (const f of files) {
        const t = evidenceType(f.originalname);
        if (!t) {
          cleanupTmp();
          return res.status(400).json({ error: `Unsupported file type: ${f.originalname}` });
        }
        if (f.size > EVIDENCE_LIMITS[t]) {
          cleanupTmp();
          const mb = (EVIDENCE_LIMITS[t] / (1024 * 1024)) | 0;
          return res.status(400).json({
            error: `${t} file "${f.originalname}" exceeds ${mb}MB limit.`,
          });
        }
      }

      const trackingCode = await uniqueTrackingCode();

      const report = await prisma.corruptionReport.create({
        data: {
          trackingCode,
          category,
          stage: "RECEIVED",
          description,
          location,
          region,
          isAnonymous: forceAnon,
          reporterName: forceAnon ? null : (reporterName || null),
          reporterPhone: forceAnon ? null : (reporterPhone || null),
          reporterNin: forceAnon ? null : (reporterNin || null),
          budgetReference: category === "PUBLIC" ? (budgetReference || null) : null,
          evidenceNote: evidenceNote || null,
        },
      });

      let evidenceRows = [];
      if (files.length > 0) {
        const finalDir = path.join(EVIDENCE_ROOT, report.id);
        fs.mkdirSync(finalDir, { recursive: true });
        for (const f of files) {
          const from = f.path;
          const to = path.join(finalDir, f.filename);
          try {
            fs.renameSync(from, to);
          } catch {
            fs.copyFileSync(from, to);
            fs.unlinkSync(from);
          }
          evidenceRows.push({
            caseId: report.id,
            type: evidenceType(f.originalname),
            path: `/uploads/evidence/${report.id}/${f.filename}`,
            filename: f.originalname,
            size: f.size,
          });
        }
        await prisma.caseEvidence.createMany({ data: evidenceRows });
        try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* noop */ }
      } else {
        cleanupTmp();
      }

      return res.status(201).json({
        ok: true,
        trackingCode: report.trackingCode,
        id: report.id,
        message: "Report received. Keep this tracking code to follow up.",
        hasEvidence: evidenceRows.length > 0,
        evidenceCount: evidenceRows.length,
      });
    } catch (err) {
      cleanupTmp();
      const msg = evidenceErrorToMessage(err);
      if (msg) return res.status(400).json({ error: msg });
      next(err);
    }
  }
);

router.get("/track/:code", async (req, res, next) => {
  try {
    const code = String(req.params.code || "").trim().toUpperCase();
    const report = await prisma.corruptionReport.findUnique({
      where: { trackingCode: code },
      select: {
        trackingCode: true,
        category: true,
        stage: true,
        status: true,
        region: true,
        location: true,
        verdict: true,
        isPublicShamed: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!report) return res.status(404).json({ found: false });
    res.json({ found: true, report });
  } catch (err) {
    next(err);
  }
});

router.get("/stats", async (_req, res, next) => {
  try {
    const [total, byStage, byCategory] = await Promise.all([
      prisma.corruptionReport.count(),
      prisma.corruptionReport.groupBy({ by: ["stage"], _count: { _all: true } }),
      prisma.corruptionReport.groupBy({ by: ["category"], _count: { _all: true } }),
    ]);
    res.json({ total, byStage, byCategory });
  } catch (err) {
    next(err);
  }
});

router.get("/wall", async (_req, res, next) => {
  try {
    const cases = await prisma.corruptionReport.findMany({
      where: {
        verdict: "CONVICTION",
        isPublicShamed: true,
      },
      orderBy: { updatedAt: "desc" },
      take: 200,
      select: {
        id: true,
        trackingCode: true,
        verdict: true,
        verdictNotes: true,
        courtName: true,
        courtCaseNumber: true,
        region: true,
        location: true,
        updatedAt: true,
      },
    });
    res.json({ count: cases.length, cases });
  } catch (err) {
    next(err);
  }
});

router.get("/list", requireAuth, requireCapability("isReviewer"), async (_req, res, next) => {
  try {
    const reports = await prisma.corruptionReport.findMany({
      orderBy: { updatedAt: "desc" },
      take: 500,
      select: {
        id: true,
        trackingCode: true,
        category: true,
        stage: true,
        verdict: true,
        isPublicShamed: true,
        location: true,
        region: true,
        isAnonymous: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const byStage = {};
    for (const s of STAGES) byStage[s] = [];
    for (const r of reports) {
      if (!byStage[r.stage]) byStage[r.stage] = [];
      byStage[r.stage].push(r);
    }

    res.json({ total: reports.length, byStage, stages: STAGES });
  } catch (err) {
    next(err);
  }
});

router.get("/:id", requireAuth, requireCapability("isReviewer"), async (req, res, next) => {
  try {
    const report = await prisma.corruptionReport.findUnique({
      where: { id: req.params.id },
      include: {
        evidence: {
          select: { id: true, type: true, path: true, filename: true, size: true, uploadedAt: true },
          orderBy: { uploadedAt: "asc" },
        },
      },
    });
    if (!report) return res.status(404).json({ error: "Not found" });
    res.json({ report });
  } catch (err) {
    next(err);
  }
});

router.post("/:id/advance", requireAuth, requireCapability("isReviewer"), async (req, res, next) => {
  try {
    const report = await prisma.corruptionReport.findUnique({ where: { id: req.params.id } });
    if (!report) return res.status(404).json({ error: "Not found" });

    const from = report.stage;
    const expectedNext = NEXT_STAGE[from];
    if (!expectedNext) {
      return res.status(400).json({ error: `Case is ${from}; no further advance.` });
    }

    const to = String(req.body?.to || "").toUpperCase();
    if (to !== expectedNext) {
      return res.status(400).json({
        error: `Invalid advance. From ${from}, next stage must be ${expectedNext}.`,
      });
    }

    const b = req.body || {};
    const data = { stage: to };
    const fields = {};

    if (to === "LEGAL_REVIEW") {
      const legalDecision = String(b.legalDecision || "").toUpperCase();
      if (!LEGAL_DECISIONS.includes(legalDecision)) {
        return res.status(400).json({ error: "legalDecision must be ALLEGATION or INSUFFICIENT." });
      }
      data.legalDecision = legalDecision;
      data.legalNotes = (b.legalNotes || "").trim() || null;
      fields.legalDecision = legalDecision;
      fields.legalNotes = data.legalNotes;
    }

    if (to === "INVESTIGATION") {
      const agency = (b.investigationAgency || "").trim();
      const investigator = (b.investigator || "").trim();
      if (!agency) return res.status(400).json({ error: "investigationAgency is required." });
      if (!investigator) return res.status(400).json({ error: "investigator is required." });
      data.investigationAgency = agency;
      data.investigator = investigator;
      fields.investigationAgency = agency;
      fields.investigator = investigator;
    }

    if (to === "PROSECUTION") {
      const office = String(b.prosecutionOffice || "").toUpperCase();
      const courtCaseNumber = (b.courtCaseNumber || "").trim();
      if (!PROSECUTION_OFFICES.includes(office)) {
        return res.status(400).json({ error: "prosecutionOffice must be IGG, DPP, or OTHER." });
      }
      if (!courtCaseNumber) return res.status(400).json({ error: "courtCaseNumber is required." });
      data.prosecutionOffice = office;
      data.courtCaseNumber = courtCaseNumber;
      fields.prosecutionOffice = office;
      fields.courtCaseNumber = courtCaseNumber;
    }

    if (to === "COURT") {
      const courtName = (b.courtName || "").trim();
      if (!courtName) return res.status(400).json({ error: "courtName is required." });
      data.courtName = courtName;
      fields.courtName = courtName;
    }

    if (to === "VERDICT") {
      const verdict = String(b.verdict || "").toUpperCase();
      const verdictNotes = (b.verdictNotes || "").trim();
      if (!VERDICTS.includes(verdict)) {
        return res.status(400).json({ error: `verdict must be one of ${VERDICTS.join(", ")}.` });
      }
      if (!verdictNotes) {
        return res.status(400).json({ error: "verdictNotes is required (name + offence for public listing)." });
      }
      data.verdict = verdict;
      data.verdictNotes = verdictNotes;
      fields.verdict = verdict;
      fields.verdictNotes = verdictNotes;
    }

    if (to === "CLOSED") { /* no extra fields */ }

    const updated = await prisma.corruptionReport.update({
      where: { id: report.id },
      data,
    });

    await writeAudit({
      action: "CORRUPTION_ADVANCE",
      actorPc: req.member.pcNumber,
      meta: { caseId: report.id, trackingCode: report.trackingCode, from, to, fields },
    });

    res.json({ ok: true, stage: updated.stage, report: updated });
  } catch (err) {
    next(err);
  }
});

// ---------------------------------------------------------------------------
// Public-shame toggle — now allowed at VERDICT *or* CLOSED (still requires
// verdict === "CONVICTION"). This lets reviewers un-list a conviction after
// the case is closed, without dropping to Prisma Studio.
// ---------------------------------------------------------------------------
router.post("/:id/public-shame", requireAuth, requireCapability("isReviewer"), async (req, res, next) => {
  try {
    const report = await prisma.corruptionReport.findUnique({ where: { id: req.params.id } });
    if (!report) return res.status(404).json({ error: "Not found" });

    const toggleableStage = report.stage === "VERDICT" || report.stage === "CLOSED";
    const isConviction = String(report.verdict || "").toUpperCase() === "CONVICTION";
    if (!toggleableStage || !isConviction) {
      return res.status(400).json({
        error: "Public listing is only allowed for a CONVICTION at VERDICT or CLOSED stage.",
      });
    }

    const desired = req.body?.isPublicShamed;
    const next = typeof desired === "boolean" ? desired : !report.isPublicShamed;

    const updated = await prisma.corruptionReport.update({
      where: { id: report.id },
      data: { isPublicShamed: next },
    });

    await writeAudit({
      action: "CORRUPTION_PUBLIC_SHAME",
      actorPc: req.member.pcNumber,
      meta: { caseId: report.id, trackingCode: report.trackingCode, isPublicShamed: next },
    });

    res.json({ ok: true, isPublicShamed: updated.isPublicShamed });
  } catch (err) {
    next(err);
  }
});

router.get(
  "/:id/evidence/:evidenceId",
  requireAuth,
  requireCapability("isReviewer"),
  async (req, res, next) => {
    try {
      const ev = await prisma.caseEvidence.findUnique({ where: { id: req.params.evidenceId } });
      if (!ev || ev.caseId !== req.params.id) {
        return res.status(404).json({ error: "Evidence not found" });
      }
      const rel = ev.path.replace(/^\/uploads\//, "");
      const filePath = path.join(process.cwd(), "uploads", rel);
      if (!fs.existsSync(filePath)) return res.status(404).json({ error: "File missing" });
      res.download(filePath, ev.filename);
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/:id/evidence-legacy",
  requireAuth,
  requireCapability("isReviewer"),
  async (req, res, next) => {
    try {
      const report = await prisma.corruptionReport.findUnique({ where: { id: req.params.id } });
      if (!report || !report.evidencePath) return res.status(404).json({ error: "No legacy evidence" });
      const filePath = path.join(process.cwd(), "uploads", "corruption", report.evidencePath);
      if (!fs.existsSync(filePath)) return res.status(404).json({ error: "File missing" });
      res.download(filePath);
    } catch (err) {
      next(err);
    }
  }
);

export default router;