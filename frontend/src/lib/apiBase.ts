const BASE = import.meta.env.VITE_API_URL || "/api";

export function api(path: string): string {
  const clean = path.startsWith("/api") ? path.slice(4) : path;
  return BASE + clean;
}