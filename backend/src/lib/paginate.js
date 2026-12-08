/**
 * Pagination helper. Parse from req.query, clamp to safe bounds.
 *   parsePage(req) -> { page, limit, skip }
 *   buildMeta(total, page, limit) -> { total, page, limit, pages }
 */
export function parsePage(req, defaultLimit) {
  const lim = defaultLimit || 20;
  const rawPage = parseInt(req.query.page, 10);
  const rawLimit = parseInt(req.query.limit, 10);
  const page = (Number.isFinite(rawPage) && rawPage > 0) ? rawPage : 1;
  const limit = (Number.isFinite(rawLimit) && rawLimit > 0 && rawLimit <= 100) ? rawLimit : lim;
  return { page: page, limit: limit, skip: (page - 1) * limit };
}

export function buildMeta(total, page, limit) {
  return {
    total: total,
    page: page,
    limit: limit,
    pages: Math.max(1, Math.ceil(total / limit)),
  };
}