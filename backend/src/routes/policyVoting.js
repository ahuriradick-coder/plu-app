import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/", requireAuth, async (_req, res) => res.json({ policies: [] }));
router.post("/:id/vote", requireAuth, async (_req, res) => res.json({ ok: true }));
export default router;