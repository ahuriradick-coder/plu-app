import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import {
  CheckCircle, Search, Filter, FileText, MapPin,
  Shield, AlertTriangle, Loader2, ArrowRight
} from "lucide-react";

interface WallEntry {
  id: string;
  trackingCode: string;
  category: string;
  status?: string;
  stage?: string;
  location?: string;
  region?: string;
  summary?: string;
  closedAt?: string;
  createdAt?: string;
}

interface Stats {
  total?: number;
  byStage?: { [k: string]: number };
  byCategory?: { [k: string]: number };
  byRegion?: { [k: string]: number };
}

const CATEGORY_LABELS: { [k: string]: string } = {
  BRIBERY: "Bribery",
  NEPOTISM: "Nepotism",
  EMBEZZLEMENT: "Embezzlement",
  ABUSE_OF_OFFICE: "Abuse of Office",
  PROCUREMENT_FRAUD: "Procurement Fraud",
  EXTORTION: "Extortion",
  SEXUAL_HARASSMENT: "Sexual Harassment",
  ELECTORAL_FRAUD: "Electoral Fraud",
  OTHER: "Other",
};

export default function CorrWall() {
  const [entries, setEntries] = useState<WallEntry[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const [wallRes, statsRes] = await Promise.all([
        api.get("/corruption/wall").catch(() => ({ data: [] })),
        api.get("/corruption/stats").catch(() => ({ data: null })),
      ]);
      const wallData = Array.isArray(wallRes.data) ? wallRes.data : (wallRes.data?.reports || wallRes.data?.wall || []);
      setEntries(wallData);
      if (statsRes.data) setStats(statsRes.data);
    } catch {
      setError("Could not load public records");
    } finally {
      setLoading(false);
    }
  }

  const filtered = entries.filter(e => {
    if (categoryFilter !== "all" && e.category !== categoryFilter) return false;
    if (regionFilter !== "all" && e.region !== regionFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return ((e.trackingCode || "") + (e.summary || "") + (e.location || "")).toLowerCase().includes(q);
    }
    return true;
  });

  const uniqueCategories = Array.from(new Set(entries.map(e => e.category).filter(Boolean)));
  const uniqueRegions = Array.from(new Set(entries.map(e => e.region).filter(Boolean)));

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-ink-900 text-white border-none">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-plu-yellow" /> Wall of Justice
        </h1>
        <p className="text-sm text-ink-300 mt-1">
          Public record of corruption cases that PLU has formally acted on. Names withheld; all reports anonymized.
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="card p-4">
            <p className="text-xs text-ink-500 uppercase font-bold">Total Reports</p>
            <p className="text-2xl font-black text-ink-900 mt-1">{stats.total ?? 0}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-ink-500 uppercase font-bold">Investigating</p>
            <p className="text-2xl font-black text-amber-600 mt-1">{stats.byStage?.INVESTIGATING ?? 0}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-ink-500 uppercase font-bold">Referred</p>
            <p className="text-2xl font-black text-blue-600 mt-1">{stats.byStage?.REFERRED ?? 0}</p>
          </div>
          <div className="card p-4">
            <p className="text-xs text-ink-500 uppercase font-bold">Resolved</p>
            <p className="text-2xl font-black text-emerald-600 mt-1">{stats.byStage?.CLOSED ?? 0}</p>
          </div>
        </div>
      )}

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-ink-400" />
          <select className="text-sm px-3 py-1.5 border border-ink-200 rounded-lg" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            {uniqueCategories.map(c => <option key={c} value={c}>{CATEGORY_LABELS[c] || c}</option>)}
          </select>
          <select className="text-sm px-3 py-1.5 border border-ink-200 rounded-lg" value={regionFilter} onChange={e => setRegionFilter(e.target.value)}>
            <option value="all">All Regions</option>
            {uniqueRegions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
            <input className="w-full pl-9 pr-3 py-1.5 border border-ink-200 rounded-lg text-sm" placeholder="Search code, district, summary..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
      </div>

      {loading && (
        <div className="card p-8 text-center text-ink-400 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading public records...
        </div>
      )}

      {error && (
        <div className="card p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" /> {error}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="card p-8 text-center text-ink-500">
          <Shield className="w-10 h-10 text-ink-300 mx-auto mb-2" />
          <p className="font-bold text-ink-700">No public records yet</p>
          <p className="text-sm mt-1">
            {entries.length === 0
              ? "This wall will show cases that PLU has formally acted on once they are concluded."
              : "No results match your current filters."}
          </p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="space-y-3">
          {filtered.map(e => (
            <div key={e.id} className="card p-4 border-l-4 border-l-emerald-500 space-y-2">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase">
                  <CheckCircle className="w-4 h-4" />
                  <span>{e.status || e.stage || "Resolved"}</span>
                </div>
                <span className="font-mono text-xs text-ink-400">{e.trackingCode}</span>
              </div>
              <h3 className="font-bold text-ink-900">
                {CATEGORY_LABELS[e.category] || e.category || "Corruption case"}
              </h3>
              {e.summary && (
                <p className="text-sm text-ink-600 line-clamp-3">{e.summary}</p>
              )}
              <div className="flex flex-wrap gap-3 text-xs text-ink-500 pt-2 border-t border-ink-100">
                {e.location && (
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{e.location}</span>
                )}
                {e.region && <span>Region: {e.region}</span>}
                {(e.closedAt || e.createdAt) !== undefined && (
                  <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{new Date(e.closedAt || e.createdAt || "").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card p-5 bg-blue-50 border border-blue-200">
        <h2 className="font-bold text-blue-900 flex items-center gap-2">
          <Shield className="w-4 h-4" /> What This Wall Shows
        </h2>
        <ul className="text-xs text-blue-800 space-y-1 list-disc pl-4 mt-2">
          <li>Only cases where PLU has referred to authorities (police, DPP, IGG) or formally concluded investigation</li>
          <li>All names withheld for legal reasons — case details are anonymized</li>
          <li>Reports currently under active investigation are not shown (to protect the process)</li>
          <li>Victims and witnesses are never identified, even indirectly</li>
        </ul>
      </div>

      <div className="flex gap-2">
        <a href="/corruption/report" className="flex-1 py-2.5 bg-plu-red text-white rounded-xl text-sm font-bold text-center hover:bg-red-700 flex items-center justify-center gap-1">
          Report Corruption <ArrowRight className="w-4 h-4" />
        </a>
        <a href="/corruption/track" className="flex-1 py-2.5 border border-ink-200 rounded-xl text-sm font-bold text-center hover:bg-ink-50">
          Track Your Report
        </a>
      </div>
    </div>
  );
}