import { Router } from "express";
const router = Router();
router.post("/callback", (req, res) => {
  if (!process.env.AT_API_KEY) return res.status(501).json({ error: "Add AT_API_KEY + AT_USERNAME" });
  const { text } = req.body;
  if (!text) return res.send("CON Welcome to PLU\n1. Check membership\n2. Report corruption");
  if (text === "1") return res.send("END You are a PLU member.");
  res.send("END Goodbye");
});
export default router;