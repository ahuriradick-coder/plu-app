import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.post("/", requireAuth, async (_req, res) => res.json({ ok: true }));
router.get("/", requireAuth, async (_req, res) => res.json({ nominations: [] }));
export default router;