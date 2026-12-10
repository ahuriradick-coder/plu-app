import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
router.get("/my-code", requireAuth, async (req, res) => {
  res.json({ code: `PLU-${req.user.id.slice(0, 8).toUpperCase()}` });
});
export default router;