import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.post("/nominate", requireAuth, async (req, res) => res.json({ ok: true, note: "Nomination submitted" }));
router.get("/", requireAuth, async (_req, res) => res.json({ nominations: [] }));
export default router;