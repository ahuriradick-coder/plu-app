import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requirePermission } from "../middleware/permissions.js";
const router = Router();
router.post("/broadcast", requireAuth, requirePermission("admin"), async (req, res) => {
  if (!process.env.AT_API_KEY) return res.status(501).json({ error: "Add AT_API_KEY" });
  res.json({ ok: true, queued: 0, note: "Wire Africa's Talking SDK here" });
});
export default router;