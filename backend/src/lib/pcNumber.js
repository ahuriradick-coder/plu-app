/**
 * Canonical PC number generator.
 * Format: PC-1000001 onwards (7 digits, no leading zero-pad below 7).
 * This matches the format produced by the live auth.js registration path.
 */
import prisma from "./prisma.js";

const PC_REGEX = /^PC-(\d+)$/;

export async function generatePcNumber() {
  // Use MAX over numeric suffix, atomic-safe via retry on collision
  for (let attempt = 0; attempt < 5; attempt++) {
    const rows = await prisma.member.findMany({
      where: { pcNumber: { startsWith: "PC-" } },
      select: { pcNumber: true },
    });
    let max = 1000000;
    for (const r of rows) {
      const m = PC_REGEX.exec(r.pcNumber);
      if (!m) continue;
      const n = parseInt(m[1], 10);
      if (Number.isFinite(n) && n > max) max = n;
    }
    const next = "PC-" + (max + 1 + attempt);
    const exists = await prisma.member.findUnique({ where: { pcNumber: next } });
    if (!exists) return next;
  }
  throw new Error("Could not allocate unique PC number after 5 attempts");
}