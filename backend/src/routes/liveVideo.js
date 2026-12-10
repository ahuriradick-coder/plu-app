import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
const router = Router();

router.post("/token", requireAuth, async (req, res) => {
  if (!process.env.AGORA_APP_ID || !process.env.AGORA_APP_CERT) {
    return res.status(501).json({
      error: "Live video not configured. Add AGORA_APP_ID + AGORA_APP_CERT env vars.",
      docs: "Sign up at https://console.agora.io to get credentials"
    });
  }
  const { channelName, uid } = req.body;
  // In production: use agora-access-token package to generate RTC token
  res.json({
    appId: process.env.AGORA_APP_ID,
    channel: channelName || `plu-${Date.now()}`,
    uid: uid || Math.floor(Math.random() * 100000),
    token: "REPLACE_WITH_AGORA_TOKEN_GENERATOR",
  });
});

router.get("/sessions", requireAuth, async (_req, res) => {
  res.json({ sessions: [], note: "Track active streams here (add Prisma model if needed)" });
});

export default router;