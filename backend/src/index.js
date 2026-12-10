import path from "path";
import express from "express";
import rateLimit from "express-rate-limit";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
dotenv.config();

// ============ BOOT GUARDRAILS (fail fast, fail loud) ============
const isProd = process.env.NODE_ENV === "production";

if (!process.env.JWT_SECRET) {
 console.error("FATAL: JWT_SECRET is not set. Refusing to start.");
 process.exit(1);
}
if (isProd && process.env.JWT_SECRET.length < 32) {
 console.error(
 "FATAL: JWT_SECRET must be at least 32 characters in production (current: " +
 process.env.JWT_SECRET.length +
 "). Refusing to start."
);
 process.exit(1);
}
if (isProd && process.env.PROTOTYPE_MODE === "true") {
 console.warn(
 "WARNING: PROTOTYPE_MODE=true in production. This should only be enabled for demos."
);
}

// ============ PRODUCTION CONFIG VALIDATION ============
if (isProd) {
 const required = ["CLIENT_URL", "NIN_HASH_SECRET"];
 const missing = required.filter(function(k) { return!process.env[k]; });
 if (missing.length) {
 console.error("FATAL: production missing required env: " + missing.join(", "));
 process.exit(1);
 }
 if (process.env.NIN_HASH_SECRET.length < 32) {
 console.error("FATAL: NIN_HASH_SECRET must be >= 32 chars in production.");
 process.exit(1);
 }
 if (process.env.PROTOTYPE_MODE === "true") {
 console.error("FATAL: PROTOTYPE_MODE=true not allowed in production.");
 process.exit(1);
 }
 console.log("[startup] production config validated");
}
// =======================================================
const saltRounds = Number(process.env.PIN_SALT_ROUNDS || 10);
if (saltRounds < 12) {
 console.warn(
 `WARNING: PIN_SALT_ROUNDS=${saltRounds} is below OWASP 2024 recommendation (12). ` +
 `Existing PINs will be transparently upgraded on next login once you raise it.`
);
}
// ================================================================

import authRoutes from "./routes/auth.js";
import memberRoutes from "./routes/members.js";
import verifyRoutes from "./routes/verify.js";
import endorsementRoutes from "./routes/endorsements.js";
import officerRoutes from "./routes/officers.js";
import auditRoutes from "./routes/audit.js";
import adminRoutes from "./routes/admin.js";
import reviewRoutes from "./routes/review.js";
import corruptionRoutes from "./routes/corruption.js";
import eventsRoutes from "./routes/events.js";
import pushRoutes from "./routes/push.js";
import reportingRoutes from "./routes/reporting.js";
import privacyRoutes from "./routes/privacy.js";
import statsRoutes from "./routes/stats.js";
import meRoutes from "./routes/me.js";
import memberDash from './routes/dashboard/member.js';
import officerDash from './routes/dashboard/officer.js';
import adminDash from './routes/dashboard/admin.js';
import reviewerDash from './routes/dashboard/reviewer.js';
import legalDash from './routes/dashboard/legal.js';
import investigationDash from './routes/dashboard/investigation.js';
import prosecutionDash from './routes/dashboard/prosecution.js';
import courtDash from './routes/dashboard/court.js';
import superadminDash from './routes/dashboard/superadmin.js';
import casesRoutes from "./routes/cases.js";
import { cleanupExpired } from "./lib/idempotency.js";
import docsRoutes from "./routes/docs.js";
import notificationsRoutes from "./routes/notifications.js";
import pointsRoutes from "./routes/points.js";
import trainingRoutes from "./routes/training.js";
import searchRoutes from "./routes/search.js";
import { startPointsWorker } from "./workers/pointsWorker.js";

const app = express();

// Serve uploaded files (photos live in uploads/photos/)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Trust the first proxy hop (Render / nginx / Cloudflare).
// Without this, req.ip is the proxy IP and rate limiting is useless in prod.
app.set("trust proxy", 1);

// Security headers (CSP off for now SPA needs to be re-verified before we enable it)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use(
 helmet({
 contentSecurityPolicy: isProd? {
 directives: {
 defaultSrc: ["'self'"],
 scriptSrc: ["'self'"],
 styleSrc: ["'self'", "'unsafe-inline'"],
 imgSrc: ["'self'", "data:", "https:"],
 connectSrc: ["'self'", process.env.CLIENT_URL || "https://plu.org.ug"],
 fontSrc: ["'self'", "data:"],
 objectSrc: ["'none'"],
 frameAncestors: ["'none'"],
 baseUri: ["'self'"],
 formAction: ["'self'"],
 upgradeInsecureRequests: [],
 },
 }: false,
 crossOriginResourcePolicy: { policy: "cross-origin" },
 hsts: isProd? { maxAge: 31536000, includeSubDomains: true, preload: true }: false,
 })
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use(
 cors({
 origin: (origin, callback) => {
 if (!origin) return callback(null, true);
 if (!isProd && (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:"))) {
 return callback(null, true);
 }
 const allowed = [process.env.CLIENT_URL,...(process.env.ADDITIONAL_ORIGINS || "").split(",").filter(Boolean)];
 if (allowed.indexOf(origin)!== -1) return callback(null, true);
 callback(new Error("Not allowed by CORS"));
 },
 credentials: true,
 })
);

// Increased from 100kb to 10mb to support base64 signature uploads
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use(express.json({ limit: "10mb" }));


// Rate limiting (15 Security) 200 requests per 15 minutes per IP

// Strict limiter for auth endpoints (5 attempts per 15 min per IP)
const authStrictLimiter = rateLimit({
 windowMs: 15 * 60 * 1000,
 max: 5,
 message: { error: "Too many attempts. Try again in 15 minutes." },
 standardHeaders: true,
 legacyHeaders: false,
});
const limiter = rateLimit({
 windowMs: 15 * 60 * 1000,
 max: 200,
 standardHeaders: true,
 legacyHeaders: false,
});
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api", limiter);

app.get("/api/health", (_req, res) =>
 res.json({
 ok: true,
 prototype: process.env.PROTOTYPE_MODE === "true",
 env: process.env.NODE_ENV || "development",
 })
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/auth", authRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/members", memberRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/verify", verifyRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/endorsements", endorsementRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/officers", officerRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/audit", auditRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/admin", adminRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/review", reviewRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/corruption", corruptionRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/events", eventsRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/push", pushRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/reporting", reportingRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/privacy", privacyRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/stats", statsRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/me", meRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/member", memberDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/officer", officerDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/admin", adminDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/reviewer", reviewerDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/legal", legalDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/investigation", investigationDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/prosecution", prosecutionDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/court", courtDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/dashboard/superadmin", superadminDash);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/cases", casesRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/notifications", notificationsRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/docs", docsRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/points", pointsRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/training", trainingRoutes);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");

app.use("/api/search", searchRoutes);


// Global error handler
startPointsWorker();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.resolve(__dirname, "../../frontend/dist");


// ---- Serve built frontend (SPA) ----
app.use(express.static(FRONTEND_DIST));
app.get(/^(?!\/api|\/uploads).*/, (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIST, "index.html"));
});
// ---- End SPA block ----
app.use((err, _req, res, _next) => {
 if (err?.name === "ZodError") {
 return res.status(400).json({ error: "Validation failed", details: err.issues });
 }
 if (err?.message === "Not allowed by CORS") {
 return res.status(403).json({ error: "Origin not allowed" });
 }
 console.error(err);
 res.status(500).json({ error: "Server error" });
});

const PORT = process.env.PORT || 4000;

// One-time cleanup of expired idempotency records at startup
cleanupExpired().then(function(n) { console.log('[startup] cleaned ' + n + ' expired idempotency records'); }).catch(function(e) { console.error('[startup] idempotency cleanup failed:', e.message); });
app.listen(PORT, () =>
 console.log(`PLU Mobi API running on http://localhost:${PORT} (env=${process.env.NODE_ENV || "development"})`)
);
