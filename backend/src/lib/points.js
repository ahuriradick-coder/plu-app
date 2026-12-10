import prisma from "./prisma.js";

export const POINT_VALUES = {
  joined: 10,
  event_rsvp: 5,
  event_attended: 10,
  corruption_report: 20,
  endorsement: 3,
  referral: 25,
  training_module: 15,
  profile_complete: 5,
};

export const BADGES = {
  founding_member: { label: "Founding Member", icon: "🎉", threshold: 10 },
  recruiter: { label: "Recruiter", icon: "👥", threshold: 25 },
  event_enthusiast: { label: "Event Enthusiast", icon: "📅", threshold: 50 },
  corruption_fighter: { label: "Corruption Fighter", icon: "🛡️", threshold: 100 },
  gold_member: { label: "Gold Member", icon: "⭐", threshold: 200 },
  platinum_member: { label: "Platinum Member", icon: "💎", threshold: 500 },
};

export async function awardPoints(memberId, points, reason, meta = null) {
  try {
    await prisma.pointTransaction.create({
      data: { memberId, points, reason, meta },
    });
    const updated = await prisma.member.update({
      where: { id: memberId },
      data: { points: { increment: points } },
      select: { id: true, points: true, name: true },
    });
    await checkAndAwardBadges(memberId, updated.points);
    return updated;
  } catch (err) {
    console.error("[awardPoints] failed:", err);
    return null;
  }
}

export async function checkAndAwardBadges(memberId, currentPoints) {
  try {
    const earned = await prisma.memberBadge.findMany({
      where: { memberId },
      select: { badgeKey: true },
    });
    const earnedKeys = new Set(earned.map(b => b.badgeKey));
    for (const [key, badge] of Object.entries(BADGES)) {
      if (badge.threshold === 0) continue;
      if (earnedKeys.has(key)) continue;
      if (currentPoints >= badge.threshold) {
        try {
          await prisma.memberBadge.create({ data: { memberId, badgeKey: key } });
        } catch (err) {}
      }
    }
  } catch (err) {
    console.error("[checkAndAwardBadges] failed:", err);
  }
}

export function generateReferralCode(pcNumber) {
  const base = pcNumber.replace(/[^A-Z0-9]/gi, "").toUpperCase();
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return "PLU" + base.slice(-4) + suffix;
}

export async function processReferral(referralCode, newMemberId) {
  try {
    const referrer = await prisma.member.findUnique({
      where: { referralCode },
      select: { id: true, name: true, pcNumber: true },
    });
    if (!referrer || referrer.id === newMemberId) return null;
    await prisma.member.update({
      where: { id: newMemberId },
      data: { referredById: referrer.id },
    });
    await awardPoints(referrer.id, POINT_VALUES.referral, "referral", {
      referredMemberId: newMemberId,
    });
    return referrer;
  } catch (err) {
    console.error("[processReferral] failed:", err);
    return null;
  }
}

export async function getLeaderboard(options = {}) {
  const { period = "all", level = "national", filter = null, limit = 20 } = options;
  const where = { status: "ACTIVE" };

  if (period === "weekly" || period === "monthly") {
    const days = period === "weekly" ? 7 : 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const txs = await prisma.pointTransaction.groupBy({
      by: ["memberId"],
      where: { createdAt: { gte: since } },
      _sum: { points: true },
      orderBy: { _sum: { points: "desc" } },
      take: limit,
    });
    const ids = txs.map(t => t.memberId);
    const members = await prisma.member.findMany({
      where: { id: { in: ids }, ...where },
      select: { id: true, pcNumber: true, name: true, region: true, location: true },
    });
    const map = new Map(members.map(m => [m.id, m]));
    return txs.map((t, i) => {
      const m = map.get(t.memberId);
      if (!m) return null;
      return {
        rank: i + 1,
        pcNumber: m.pcNumber,
        name: m.name,
        region: m.region,
        location: m.location,
        points: t._sum.points || 0,
      };
    }).filter(Boolean);
  }

  if (level === "region" && filter) where.region = filter;
  if (level === "district" && filter) where.location = filter;

  const members = await prisma.member.findMany({
    where,
    orderBy: { points: "desc" },
    take: limit,
    select: { id: true, pcNumber: true, name: true, region: true, location: true, points: true },
  });

  return members.map((m, i) => ({
    rank: i + 1,
    pcNumber: m.pcNumber,
    name: m.name,
    region: m.region,
    location: m.location,
    points: m.points,
  }));
}

export async function getMemberRank(memberId) {
  try {
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      select: { points: true },
    });
    if (!member) return null;
    const higher = await prisma.member.count({
      where: { status: "ACTIVE", points: { gt: member.points } },
    });
    const total = await prisma.member.count({ where: { status: "ACTIVE" } });
    return { rank: higher + 1, total, points: member.points };
  } catch {
    return null;
  }
}