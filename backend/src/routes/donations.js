import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.post("/initiate", requireAuth, async (req, res) => {
  if (!process.env.FLUTTERWAVE_SECRET) return res.status(501).json({ error: "Add FLUTTERWAVE_SECRET env var" });
  res.json({ ok: true, note: "Wire Flutterwave SDK here", amount: req.body.amount });
});
export default router;