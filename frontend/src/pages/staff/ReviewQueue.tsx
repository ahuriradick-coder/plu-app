import { useState, useEffect } from "react";
import { api } from "../../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../lib/auth";
import { ArrowLeft, CheckCircle2, XCircle, AlertCircle, Image as ImageIcon } from "lucide-react";

interface QueueItem {
  id: string;
  pcNumber: string;
  name: string;
  photoPath: string;
  status: string;
  createdAt: string;
}

export default function ReviewQueue() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [items, setItems] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(api("/review/photos/queue"), { headers: { Authorization: "Bearer " + token } });
      if (!r.ok) throw new Error();
      const j = await r.json();
      setItems(j.records || []);
    } catch {
      setError("Could not load review queue");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [token]);

  async function approve(id: string) {
    setBusy(id);
    try {
      const r = await fetch(api("/review/") + id + "/photo/approve", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      });
      if (!r.ok) throw new Error();
      setItems(prev => prev.filter(i => i.id !== id));
    } catch {
      alert("Approve failed");
    } finally {
      setBusy(null);
    }
  }

  async function reject(id: string) {
    if (!reason.trim()) { alert("Enter a rejection reason"); return; }
    setBusy(id);
    try {
      const r = await fetch(api("/review/") + id + "/photo/reject", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      if (!r.ok) throw new Error();
      setItems(prev => prev.filter(i => i.id !== id));
      setRejecting(null);
      setReason("");
    } catch {
      alert("Reject failed");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <header className="bg-ink-900 sticky top-0 z-30 shadow-2xl border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate("/dashboard")} className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 active:scale-95 transition">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <p className="text-[10px] font-black text-plu-yellow tracking-[0.2em] uppercase">Review Queue</p>
            <p className="text-[10px] text-white/40 font-medium">{items.length} photo{items.length !== 1 ? "s" : ""} pending</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-4">
        {loading && (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-plu-yellow border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-ink-400 font-bold uppercase tracking-widest">Loading queue</p>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-rose-900">{error}</p>
              <button onClick={load} className="text-xs text-rose-700 underline mt-1">Try again</button>
            </div>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-ink-100">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
            <p className="text-lg font-black text-ink-900 mb-1">All caught up</p>
            <p className="text-sm text-ink-400">No photos waiting for review</p>
          </div>
        )}

        {items.map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-ink-100 animate-fade-up">
            <div className="aspect-[4/3] bg-ink-900 relative">
              <img
                src={item.photoPath}
                alt={item.name}
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-black text-ink-900">{item.name}</p>
                  <p className="text-[11px] text-ink-400">{item.pcNumber} Â· submitted {new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-black uppercase">{item.status}</span>
              </div>

              {rejecting === item.id ? (
                <div className="space-y-2">
                  <textarea
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    placeholder="Reason for rejection (shown to the member)"
                    className="w-full px-3 py-2 border border-rose-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button onClick={() => { setRejecting(null); setReason(""); }} className="flex-1 py-2.5 bg-ink-100 text-ink-700 font-bold rounded-xl text-sm">Cancel</button>
                    <button onClick={() => reject(item.id)} disabled={busy === item.id} className="flex-1 py-2.5 bg-rose-600 text-white font-bold rounded-xl text-sm disabled:opacity-50">
                      {busy === item.id ? "Rejectingâ€¦" : "Confirm reject"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setRejecting(item.id)} className="flex-1 py-2.5 bg-rose-50 text-rose-700 font-bold rounded-xl text-sm flex items-center justify-center gap-1.5 hover:bg-rose-100 transition">
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                  <button onClick={() => approve(item.id)} disabled={busy === item.id} className="flex-1 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition disabled:opacity-50">
                    <CheckCircle2 className="w-4 h-4" /> {busy === item.id ? "Approvingâ€¦" : "Approve"}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
