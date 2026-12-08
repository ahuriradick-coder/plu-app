/**
 * Per-endpoint rate limiters. Apply to specific routes via router.use().
 *
 * Express-rate-limit instance per limiter — do not share between routes
 * unless the window/max are identical.
 */
import rateLimit from "express-rate-limit";

// Strict: verification endpoint — prevents enumeration
export const verifyLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many verification attempts. Try again in a minute." },
});

// Very strict: case transitions — prevents automation abuse
export const caseAdvanceLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many case transitions. Try again in a minute." },
});

// Moderate: endorsement submission
export const endorseLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many endorsement attempts. Try again in a minute." },
});