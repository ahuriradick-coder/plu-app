import { Router } from "express";
import prisma from "../lib/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { getLeaderboard, getMemberRank, BADGES, POINT_VALUES } from "../lib/points.js";

const router = Router();

router.get("/me", requireAuth, async (req, res) => {
  try {
    const [member, transactions, badges, rank] = await Promise.all([
      prisma.member.findUnique({
        where: { id: req.member.id },
        select: { points: true, referralCode: true, name: true, pcNumber: true },
      }),
      prisma.pointTransaction.findMany({
        where: { memberId: req.member.id },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.memberBadge.findMany({
        where: { memberId: req.member.id },
        orderBy: { earnedAt: "desc" },
      }),
      getMemberRank(req.member.id),
    ]);

    res.json({
      points: member?.points || 0,
      referralCode: member?.referralCode,
      transactions: transactions.map(t => ({
        id: t.id,
        points: t.points,
        reason: t.reason,
        createdAt: t.createdAt,
      })),
      badges: badges.map(b => ({
        key: b.badgeKey,
        label: BADGES[b.badgeKey]?.label || b.badgeKey,
        icon: BADGES[b.badgeKey]?.icon || "🏅",
        earnedAt: b.earnedAt,
      })),
      rank: rank?.rank || null,
      totalMembers: rank?.total || null,
    });
  } catch (err) {
    console.error("[points/me]", err);
    res.status(500).json({ error: "Failed to load points" });
  }
});

router.get("/leaderboard", async (req, res) => {
  try {
    const period = (req.query.period || "all").toString();
    const level = (req.query.level || "national").toString();
    const filter = req.query.filter ? req.query.filter.toString() : null;
    const limit = Math.min(parseInt(req.query.limit || "20", 10) || 20, 100);
    const leaders = await getLeaderboard({ period, level, filter, limit });
    res.json({ leaders });
  } catch (err) {
    console.error("[leaderboard]", err);
    res.status(500).json({ error: "Failed to load leaderboard" });
  }
});

router.get("/badges", async (_req, res) => {
  try {
    const all = Object.entries(BADGES).map(([key, b]) => ({
      key,
      label: b.label,
      icon: b.icon,
      threshold: b.threshold,
    }));
    res.json({ badges: all, pointValues: POINT_VALUES });
  } catch (err) {
    res.status(500).json({ error: "Failed" });
  }
});

export default router;