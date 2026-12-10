import { Router } from "express";
import { PrismaClient } from "@prisma/client";
const router = Router();
const prisma = new PrismaClient();

router.post("/callback", async (req, res) => {
  if (!process.env.AT_API_KEY) {
    return res.status(501).json({ error: "USSD not configured. Add AT_API_KEY + AT_USERNAME." });
  }
  const { phoneNumber, text } = req.body;
  const input = (text || "").trim();
  if (input === "") {
    return res.send("CON Welcome to PLU\n1. Check membership\n2. Report corruption\n3. Exit");
  }
  if (input === "1") {
    const member = await prisma.member.findFirst({ where: { phone: phoneNumber } });
    return res.send(member ? `END You are a PLU member. PC: ${member.pcNo}` : "END Not registered. Visit plu-app.onrender.com");
  }
  if (input === "2") return res.send("END Call 0800-PLU-REPORT to report corruption.");
  res.send("END Goodbye");
});

export default router;