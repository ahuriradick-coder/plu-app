import { useState, useEffect } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { ArrowLeft, Bell, CheckCircle2, AlertCircle, Info } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  body: string;
  type?: string;
  read?: boolean;
  createdAt: string;
}

export default function Notifications() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [items, setItems] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(api("/notifications"), { headers: { Authorization: "Bearer " + token } })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(j => setItems(j.notifications || j.records || []))
      .catch(() => setError("Could not load notifications"))
      .finally(() => setLoading(false));
  }, [token]);

  const iconFor = (type?: string) => {
    if (type === "success" || type === "APPROVED") return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    if (type === "error" || type === "REJECTED") return <AlertCircle className="w-5 h-5 text-rose-500" />;
    return <Info className="w-5 h-5 text-plu-yellow" />;
  };

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <header className="bg-ink-900 sticky top-0 z-30 shadow-2xl border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate("/dashboard")} className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 active:scale-95 transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <p className="text-[10px] font-black text-plu-yellow tracking-[0.2em] uppercase">Notifications</p>
            <p className="text-[10px] text-white/40 font-medium">{items.length} updates</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-2">
        {loading && (
          <div className="space-y-2">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-ink-100 animate-pulse">
                <div className="h-3 bg-ink-100 rounded w-1/2 mb-2" />
                <div className="h-2 bg-ink-100 rounded w-3/4" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="bg-rose-50 rounded-2xl border border-rose-200 p-4 text-sm text-rose-900 font-bold">{error}</div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-ink-100">
            <Bell className="w-16 h-16 text-ink-300 mx-auto mb-3" />
            <p className="text-lg font-black text-ink-900 mb-1">No notifications</p>
            <p className="text-sm text-ink-400">Updates about your membership will appear here</p>
          </div>
        )}

        {items.map(n => (
          <div key={n.id} className={"rounded-2xl shadow-lg p-4 border animate-fade-up " + (n.read ? "bg-white border-ink-100" : "bg-plu-yellow/5 border-plu-yellow/30")}>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-ink-50 flex items-center justify-center flex-shrink-0">
                {iconFor(n.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-ink-900">{n.title || "Notification"}</p>
                <p className="text-xs text-ink-500 mt-0.5">{n.body || ""}</p>
                <p className="text-[10px] text-ink-400 mt-1">{n.createdAt ? new Date(n.createdAt).toLocaleString() : ""}</p>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
