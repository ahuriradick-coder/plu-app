import { Router } from "express";
import prisma from "../lib/prisma.js";
import { parsePage, buildMeta } from "../lib/paginate.js";

const router = Router();

router.get("/", async function(req, res) {
  const q = (req.query.q || "").toString().trim();
  const { page, limit, skip } = parsePage(req, 50);

  const where = q ? {
    OR: [
      { name: { contains: q } },
      { poNumber: { contains: q } },
      { role: { contains: q } },
      { location: { contains: q } },
    ],
  } : {};

  const total = await prisma.patrioticOfficer.count({ where: where });
  const officers = await prisma.patrioticOfficer.findMany({
    where: where,
    orderBy: { name: "asc" },
    skip: skip,
    take: limit,
  });

  res.json({ officers: officers, meta: buildMeta(total, page, limit) });
});

export default router;