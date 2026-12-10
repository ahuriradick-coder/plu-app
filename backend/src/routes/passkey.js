import { Router } from "express";
const router = Router();
router.post("/register", (_req, res) => res.status(501).json({ error: "Add @simplewebauthn/server dependency" }));
router.post("/login", (_req, res) => res.status(501).json({ error: "Add @simplewebauthn/server dependency" }));
export default router;