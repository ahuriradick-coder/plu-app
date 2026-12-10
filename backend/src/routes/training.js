import { Router } from "express";
import crypto from "node:crypto";
import prisma from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { awardPoints, POINT_VALUES } from "../lib/points.js";

const router = Router();

// GET /api/training/modules - all modules with lesson counts
router.get("/modules", async (_req, res) => {
  try {
    const modules = await prisma.trainingModule.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      include: {
        _count: { select: { lessons: true, completions: true } },
      },
    });
    res.json({ modules });
  } catch (err) {
    console.error("[training/modules]", err);
    res.status(500).json({ error: "Failed to load modules" });
  }
});

// GET /api/training/modules/:key - single module with lessons + questions
router.get("/modules/:key", async (req, res) => {
  try {
    const mod = await prisma.trainingModule.findUnique({
      where: { key: req.params.key },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: {
            questions: { orderBy: { order: "asc" } },
          },
        },
      },
    });
    if (!mod) return res.status(404).json({ error: "Module not found" });
    res.json({ module: mod });
  } catch (err) {
    console.error("[training/module]", err);
    res.status(500).json({ error: "Failed to load module" });
  }
});

// GET /api/training/my-progress - member's completions
router.get("/my-progress", requireAuth, async (req, res) => {
  try {
    const completions = await prisma.trainingCompletion.findMany({
      where: { memberId: req.member.id },
      include: { module: true },
      orderBy: { completedAt: "desc" },
    });
    res.json({ completions });
  } catch (err) {
    res.status(500).json({ error: "Failed to load progress" });
  }
});

// POST /api/training/quiz/:moduleKey - submit quiz answers
router.post("/quiz/:moduleKey", requireAuth, async (req, res) => {
  try {
    const { answers } = req.body;
    if (!answers || typeof answers !== "object") {
      return res.status(400).json({ error: "answers object required (questionId: chosenIndex)" });
    }
    
    const mod = await prisma.trainingModule.findUnique({
      where: { key: req.params.moduleKey },
      include: {
        lessons: {
          include: { questions: true },
        },
      },
    });
    if (!mod) return res.status(404).json({ error: "Module not found" });
    
    // Grade quiz
    let correct = 0;
    let total = 0;
    const results = [];
    for (const lesson of mod.lessons) {
      for (const q of lesson.questions) {
        total++;
        const chosen = answers[q.id];
        const isCorrect = chosen === q.correctIdx;
        if (isCorrect) correct++;
        results.push({ questionId: q.id, chosen, correct: q.correctIdx, isCorrect });
      }
    }
    
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = score >= 70;
    
    // Record completion
    let certificateCode = null;
    if (passed) {
      certificateCode = "PLU-CERT-" + crypto.randomBytes(4).toString("hex").toUpperCase();
    }
    
    const existing = await prisma.trainingCompletion.findUnique({
      where: { memberId_moduleId: { memberId: req.member.id, moduleId: mod.id } },
    });
    
    let completion;
    if (existing) {
      completion = await prisma.trainingCompletion.update({
        where: { id: existing.id },
        data: { score, total, passed, certificateCode: existing.certificateCode || certificateCode },
      });
    } else {
      completion = await prisma.trainingCompletion.create({
        data: {
          memberId: req.member.id,
          moduleId: mod.id,
          score,
          total,
          passed,
          certificateCode,
        },
      });
    }
    
    // Award points on first pass
    if (passed && !existing?.passed) {
      awardPoints(req.member.id, POINT_VALUES.training_module || 15, "training_module", { moduleKey: mod.key }).catch(() => {});
    }
    
    res.json({
      passed,
      score,
      correct,
      total,
      certificateCode: completion.certificateCode,
      results,
    });
  } catch (err) {
    console.error("[training/quiz]", err);
    res.status(500).json({ error: "Failed to grade quiz" });
  }
});

// GET /api/training/certificate/:code - verify certificate
router.get("/certificate/:code", async (req, res) => {
  try {
    const c = await prisma.trainingCompletion.findUnique({
      where: { certificateCode: req.params.code },
      include: { member: { select: { pcNumber: true, name: true } }, module: true },
    });
    if (!c) return res.status(404).json({ error: "Certificate not found" });
    res.json({
      certificateCode: c.certificateCode,
      holder: c.member,
      module: { title: c.module.title, key: c.module.key },
      score: c.score,
      total: c.total,
      completedAt: c.completedAt,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
});

export default router;