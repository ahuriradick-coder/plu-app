import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/candidates", requireAuth, async (_req, res) => res.json({ candidates: [] }));
router.post("/vote", requireAuth, async (req, res) => res.json({ ok: true }));
export default router;