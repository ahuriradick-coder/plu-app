import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/", requireAuth, async (_req, res) => res.json({ contacts: [] }));
router.post("/", requireAuth, async (req, res) => res.json({ ok: true }));
export default router;