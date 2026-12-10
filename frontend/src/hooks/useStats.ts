import { useState, useEffect } from "react";
import { api } from "../lib/api";

export interface AppStats {
  members: number;
  districts: number;
  cases: number;
  endorsements: number;
  audits: number;
}

let cache: AppStats | null = null;
let lastFetch = 0;
const CACHE_MS = 60_000;

export function useStats() {
  const [stats, setStats] = useState<AppStats | null>(cache);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    const now = Date.now();
    if (cache && now - lastFetch < CACHE_MS) {
      setStats(cache);
      setLoading(false);
      return;
    }
    let cancelled = false;
    api
      .get("/stats")
      .then(({ data }) => {
        if (cancelled) return;
        cache = data;
        lastFetch = now;
        setStats(data);
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  return { stats, loading };
}