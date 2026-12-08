/**
 * Centralized notification dispatcher.
 *
 * Single function: notify(event, member, context) — routes to email, push, SMS
 * based on member preferences and channel availability.
 *
 * Every dispatch is logged in NotificationLog regardless of outcome.
 */
import prisma from "./prisma.js";
import { sendEmail } from "./mailer.js";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const webpush = require("web-push");

const VAPID_ENABLED =
  Boolean(process.env.VAPID_PUBLIC_KEY) && Boolean(process.env.VAPID_PRIVATE_KEY);

// ─── Email templates ──────────────────────────────────────────────────────
const EMAIL_TEMPLATES = {
  REGISTRATION_APPROVED: function(ctx) {
    return {
      subject: "Your PLU membership has been approved",
      text: "Hello " + ctx.name + ",\n\nYour membership (PC: " + ctx.pcNumber + ") has been approved. You can now sign in.\n\n— PLU Mobi",
    };
  },
  REGISTRATION_REJECTED: function(ctx) {
    return {
      subject: "Your PLU membership application",
      text: "Hello " + ctx.name + ",\n\nYour application (PC: " + ctx.pcNumber + ") was not approved. Reason: " + (ctx.reason || "not specified") + "\n\n— PLU Mobi",
    };
  },
  CASE_TRANSITION: function(ctx) {
    return {
      subject: "Case " + ctx.trackingCode + " status update",
      text: "Hello " + ctx.name + ",\n\nCase " + ctx.trackingCode + " has moved from " + ctx.fromStage + " to " + ctx.toStage + ".\n\n— PLU Mobi",
    };
  },
  PASSWORD_RESET: function(ctx) {
    return {
      subject: "Reset your PLU Mobi PIN",
      text: "Use this token to reset your PIN: " + ctx.token + "\n\nThis link expires in 30 minutes.\n\n— PLU Mobi",
    };
  },
};

// ─── Push templates ───────────────────────────────────────────────────────
// Lock-screen privacy: never include names, PCs, case numbers in push body.
const PUSH_TEMPLATES = {
  REGISTRATION_APPROVED: function() { return { title: "PLU Mobi", body: "Your account is ready." }; },
  REGISTRATION_REJECTED: function() { return { title: "PLU Mobi", body: "There is an update about your application." }; },
  CASE_TRANSITION:        function() { return { title: "PLU Mobi", body: "A case you are involved with has an update." }; },
  PASSWORD_RESET:         function() { return { title: "PLU Mobi", body: "A PIN reset was requested for your account." }; },
};

// ─── Core dispatcher ──────────────────────────────────────────────────────
export async function notify(event, member, context) {
  if (!member) return { skipped: "no-member" };

  // Load preferences (create default if missing)
  let prefs = await prisma.notificationPreference.findUnique({ where: { memberId: member.id } });
  if (!prefs) {
    prefs = await prisma.notificationPreference.create({ data: { memberId: member.id } });
  }

  const results = { email: null, push: null, sms: null };

  // ─── Email ──────────────────────────────────────────────────────────
  if (prefs.email && member.email) {
    const tpl = EMAIL_TEMPLATES[event];
    if (tpl) {
      const { subject, text } = tpl(context || {});
      try {
        const res = await sendEmail({ to: member.email, subject: subject, text: text });
        await logNotification(member.id, "EMAIL", event, member.email, subject, text, "SENT", null);
        results.email = "sent";
      } catch (e) {
        await logNotification(member.id, "EMAIL", event, member.email, subject, text, "FAILED", e.message);
        results.email = "failed: " + e.message;
      }
    }
  }

  // ─── Push ───────────────────────────────────────────────────────────
  if (prefs.push && VAPID_ENABLED) {
    const subs = await prisma.pushSubscription.findMany({ where: { memberId: member.id } });
    if (subs.length > 0) {
      const tpl = PUSH_TEMPLATES[event];
      if (tpl) {
        const payload = JSON.stringify(tpl(context || {}));
        let sent = 0, failed = 0;
        for (const s of subs) {
          try {
            await webpush.sendNotification(
              { endpoint: s.endpoint, keys: JSON.parse(s.keys) },
              payload
            );
            sent++;
          } catch (e) {
            failed++;
            if (e.statusCode === 410 || e.statusCode === 404) {
              // Subscription expired — clean up
              await prisma.pushSubscription.delete({ where: { id: s.id } }).catch(function(){});
            }
          }
        }
        await logNotification(member.id, "PUSH", event, subs.length + " subscription(s)", null, payload, failed === 0 ? "SENT" : "PARTIAL", failed > 0 ? failed + " failed" : null);
        results.push = sent + " sent, " + failed + " failed";
      }
    } else {
      results.push = "no-subscriptions";
    }
  }

  // ─── SMS (stub — no provider wired) ────────────────────────────────
  if (prefs.sms && member.phone) {
    // In production, replace with Twilio / Africa's Talking / etc.
    await logNotification(member.id, "SMS", event, member.phone, null, "(SMS provider not configured)", "QUEUED", null);
    results.sms = "queued (provider not configured)";
  }

  return results;
}

async function logNotification(memberId, channel, event, recipient, subject, body, status, errorMsg) {
  try {
    await prisma.notificationLog.create({
      data: {
        memberId: memberId,
        channel: channel,
        event: event,
        recipient: recipient,
        subject: subject,
        body: body ? body.substring(0, 500) : null,
        status: status,
        errorMsg: errorMsg,
      },
    });
  } catch (e) {
    console.error("[notify] log write failed:", e.message);
  }
}