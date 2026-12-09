import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Search, MapPin, User, X } from "lucide-react";

type Officer = {
  id: string;
  name: string;
  poNumber: string;
  role: string;
  location: string;
  level: string;
  region?: string;
  district?: string;
  photoPath?: string;
  bio?: string;
  appointedAt?: string;
  termEndsAt?: string;
  status: string;
  phone?: string;
  email?: string;
  publicContact?: boolean;
};

const LEVELS = ["all", "national", "regional", "district", "subcounty", "village"];

export default function Officers() {
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 50, pages: 1 });
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Officer | null>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (level !== "all") params.set("level", level);
    params.set("page", String(page));
    params.set("limit", "50");
    api.get("/officers?" + params.toString())
      .then(function(r) {
        setOfficers(r.data.officers || []);
        setMeta(r.data.meta || { total: 0, page: 1, limit: 50, pages: 1 });
      })
      .catch(function() { setOfficers([]); })
      .finally(function() { setLoading(false); });
  }, [q, level, page]);

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <h1 className="text-xl font-bold">Officers Register</h1>
        <p className="text-sm text-ink-500 mt-1">Public register of {meta.total} Patriotic Officers.</p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-ink-400" />
          <input
            placeholder="Search by name, PO number, role, district..."
            className="input pl-12"
            value={q}
            onChange={function(e) { setQ(e.target.value); setPage(1); }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {LEVELS.map(function(lv) {
            const active = level === lv;
            return (
              <button
                key={lv}
                onClick={function() { setLevel(lv); setPage(1); }}
                className={
                  "px-3 py-1.5 rounded-full text-xs font-bold capitalize " +
                  (active ? "bg-plu-yellow text-ink-900" : "bg-ink-100 text-ink-600")
                }
              >
                {lv}
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <div className="space-y-3">
          {[1,2,3].map(function(i) {
            return <div key={i} className="card p-4 h-20 animate-pulse bg-ink-100/40" />;
          })}
        </div>
      )}

      {!loading && officers.length === 0 && (
        <div className="card p-8 text-center text-ink-400">No officers found.</div>
      )}

      {!loading && officers.length > 0 && (
        <div className="space-y-3">
          {officers.map(function(o) {
            return (
              <button
                key={o.id}
                onClick={function() { setSelected(o); }}
                className="card p-4 flex items-center gap-4 w-full text-left hover:ring-2 hover:ring-plu-yellow transition"
              >
                {o.photoPath ? (
                  <img
                    src={"/api/uploads/photos/" + o.photoPath}
                    alt={o.name}
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 bg-plu-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-7 h-7 text-ink-900" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-ink-900 truncate">{o.name}</p>
                  <p className="text-xs text-ink-600 font-medium">{o.role}</p>
                  <p className="text-xs text-ink-400 font-mono mt-0.5">{o.poNumber}</p>
                  <p className="text-xs text-ink-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    <span className="capitalize">{o.level}</span>
                    {o.region && <span> - {o.region}</span>}
                    {o.district && <span> - {o.district}</span>}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {meta.pages > 1 && (
        <div className="flex items-center justify-between card p-3">
          <button
            disabled={page <= 1}
            onClick={function() { setPage(page - 1); }}
            className="text-xs font-bold text-ink-700 disabled:opacity-40 px-3 py-1"
          >
            &lt; Prev
          </button>
          <span className="text-xs text-ink-500">Page {page} of {meta.pages}</span>
          <button
            disabled={page >= meta.pages}
            onClick={function() { setPage(page + 1); }}
            className="text-xs font-bold text-ink-700 disabled:opacity-40 px-3 py-1"
          >
            Next &gt;
          </button>
        </div>
      )}

      <a
        href={(import.meta.env.VITE_API_URL || "http://localhost:4000/api") + "/officers/export.csv"}
        className="inline-block text-xs font-bold text-ink-600 underline"
        download
      >
        Download CSV directory
      </a>

      {selected && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4"
          onClick={function() { setSelected(null); }}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full max-h-[85vh] overflow-y-auto p-5 space-y-3"
            onClick={function(e) { e.stopPropagation(); }}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                {selected.photoPath ? (
                  <img
                    src={"/api/uploads/photos/" + selected.photoPath}
                    alt={selected.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-16 h-16 bg-plu-yellow rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-ink-900" />
                  </div>
                )}
                <div>
                  <p className="font-bold text-ink-900">{selected.name}</p>
                  <p className="text-xs text-ink-600">{selected.role}</p>
                  <p className="text-xs text-ink-400 font-mono">{selected.poNumber}</p>
                </div>
              </div>
              <button onClick={function() { setSelected(null); }} className="p-1">
                <X className="w-5 h-5 text-ink-400" />
              </button>
            </div>

            {selected.bio && (
              <p className="text-sm text-ink-700 leading-relaxed">{selected.bio}</p>
            )}

            <div className="text-xs text-ink-600 space-y-1.5">
              <p><span className="font-bold">Level:</span> <span className="capitalize">{selected.level}</span></p>
              {selected.region && <p><span className="font-bold">Region:</span> {selected.region}</p>}
              {selected.district && <p><span className="font-bold">District:</span> {selected.district}</p>}
              {selected.location && <p><span className="font-bold">Location:</span> {selected.location}</p>}
              {selected.appointedAt && (
                <p><span className="font-bold">Appointed:</span> {new Date(selected.appointedAt).toLocaleDateString()}</p>
              )}
              {selected.termEndsAt && (
                <p><span className="font-bold">Term ends:</span> {new Date(selected.termEndsAt).toLocaleDateString()}</p>
              )}
              {selected.publicContact && selected.phone && (
                <p><span className="font-bold">Phone:</span> {selected.phone}</p>
              )}
              {selected.publicContact && selected.email && (
                <p><span className="font-bold">Email:</span> {selected.email}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}