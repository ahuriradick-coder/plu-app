import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/", requireAuth, async (_req, res) => res.json({ declarations: [] }));
export default router;