import { Router } from "express";
const router = Router();
router.post("/register", (_req, res) => res.status(501).json({ error: "Install @simplewebauthn/server" }));
router.post("/login", (_req, res) => res.status(501).json({ error: "Install @simplewebauthn/server" }));
export default router;