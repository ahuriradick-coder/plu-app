import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

// GET /api/search?q=term
router.get("/", async (req, res) => {
  try {
    const q = (req.query.q || "").toString().trim();
    if (!q || q.length < 2) {
      return res.json({ results: [], query: q });
    }
    const searchTerm = q.toLowerCase();
    const limit = Math.min(parseInt(req.query.limit || "5", 10) || 5, 10);

    const [members, officers, events, reports] = await Promise.all([
      prisma.member.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { pcNumber: { contains: q, mode: "insensitive" } },
            { phone: { contains: q, mode: "insensitive" } },
            { location: { contains: q, mode: "insensitive" } },
          ],
          status: "ACTIVE",
        },
        select: { id: true, pcNumber: true, name: true, location: true, region: true },
        take: limit,
      }),
      prisma.patrioticOfficer.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { poNumber: { contains: q, mode: "insensitive" } },
            { role: { contains: q, mode: "insensitive" } },
            { district: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, poNumber: true, name: true, role: true, district: true },
        take: limit,
      }),
      prisma.event.findMany({
        where: {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
            { location: { contains: q, mode: "insensitive" } },
          ],
          startAt: { gte: new Date(Date.now() - 86400000) },
        },
        select: { id: true, title: true, location: true, startAt: true },
        take: limit,
        orderBy: { startAt: "asc" },
      }),
      prisma.corruptionReport.findMany({
        where: {
          OR: [
            { trackingCode: { contains: q, mode: "insensitive" } },
            { category: { contains: q, mode: "insensitive" } },
            { location: { contains: q, mode: "insensitive" } },
          ],
        },
        select: { id: true, trackingCode: true, category: true, location: true, status: true },
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    // Group results
    const results = [
      ...members.map(function(m) {
        return { type: "member", id: m.id, title: m.name, subtitle: m.pcNumber + " · " + (m.location || m.region || ""), href: "/verify?code=" + m.pcNumber };
      }),
      ...officers.map(function(o) {
        return { type: "officer", id: o.id, title: o.name, subtitle: o.poNumber + " · " + o.role + " · " + (o.district || ""), href: "/officers" };
      }),
      ...events.map(function(e) {
        return { type: "event", id: e.id, title: e.title, subtitle: e.location + " · " + new Date(e.startAt).toLocaleDateString("en-GB"), href: "/events" };
      }),
      ...reports.map(function(r) {
        return { type: "report", id: r.id, title: r.trackingCode, subtitle: r.category + " · " + r.location + " · " + r.status, href: "/corruption/track" };
      }),
    ];

    res.json({ results, query: q, total: results.length });
  } catch (err) {
    console.error("[search]", err);
    res.status(500).json({ error: "Search failed" });
  }
});

export default router;