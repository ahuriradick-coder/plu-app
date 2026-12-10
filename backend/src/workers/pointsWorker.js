import prisma from "../lib/prisma.js";

export async function pointsWorker() {
  try {
    const pending = await prisma.member.findMany({ where: { status: "VERIFIED", points: { lt: 10 } }, take: 100 });
    for (const m of pending) {
      await prisma.point.create({ data: { memberId: m.id, amount: 10, reason: "Welcome bonus", awardedBy: "SYSTEM" } });
      await prisma.member.update({ where: { id: m.id }, data: { points: { increment: 10 } } });
    }
    console.log(`[pointsWorker] awarded to ${pending.length} members`);
  } catch (e) { console.error("[pointsWorker]", e.message); }
}
export function startPointsWorker() {
  pointsWorker();
  setInterval(pointsWorker, 10 * 60 * 1000);
}