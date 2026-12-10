import { Router } from "express";
const router = Router();

router.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  res.status(403).send("forbidden");
});

router.post("/webhook", async (req, res) => {
  if (!process.env.WHATSAPP_TOKEN) {
    return res.status(501).json({ error: "WhatsApp not configured. Add WHATSAPP_TOKEN + WHATSAPP_VERIFY_TOKEN env vars." });
  }
  console.log("[WhatsApp] message:", JSON.stringify(req.body));
  res.status(200).send("OK");
});

export default router;