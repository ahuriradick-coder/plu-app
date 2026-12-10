import { useState, useEffect } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, Users, Clock, MapPin, Shield, Search, AlertCircle, CheckCircle2, Ban, UserCheck, FileWarning } from "lucide-react";

interface Stats {
 totalMembers: number;
 newInPeriod: number;
 activeRegions: number;
 pendingReviews: number;
 recentlyActive: { active: number; inactive: number };
 byRegion: { region: string; count: number }[];
}

interface MemberRow {
 id: string;
 pcNumber: string;
 name: string;
 phone: string | null;
 email: string | null;
 location: string;
 status: string;
 isAdmin: boolean;
 isReviewer: boolean;
 createdAt: string;
}

export default function Admin() {
 const navigate = useNavigate();
 const { token } = useAuth() as any;
 const [stats, setStats] = useState<Stats | null>(null);
 const [members, setMembers] = useState<MemberRow[]>([]);
 const [total, setTotal] = useState(0);
 const [page, setPage] = useState(1);
 const [pages, setPages] = useState(1);
 const [search, setSearch] = useState("");
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const [actionId, setActionId] = useState<string | null>(null);
 const limit = 20;

 useEffect(() => {
 const headers = { Authorization: "Bearer " + token };
 setLoading(true);
 setError("");
 Promise.all([
 fetch(api("/admin/stats?period=1m"), { headers }).then(r => r.ok? r.json(): Promise.reject("stats")),
 fetch(api("/admin/users?page=") + page + "&limit=" + limit + (search? "&q=" + encodeURIComponent(search): ""), { headers })
.then(r => r.ok? r.json(): Promise.reject("users")),
])
.then(([s, u]) => {
 setStats(s);
 setMembers(u.users || []);
 setTotal(u.total || 0);
 setPages(u.pages || 1);
 })
.catch(() => setError("Could not load admin data. Check your connection."))
.finally(() => setLoading(false));
 }, [page, search, token]);

 async function toggleSuspend(member: MemberRow) {
 const action = member.status === "SUSPENDED"? "activate": "suspend";
 if (!confirm(action === "suspend"? "Suspend " + member.name + "?": "Activate " + member.name + "?")) return;
 setActionId(member.id);
 try {
 const r = await fetch(api("/admin/users/") + member.id + "/" + action, {
 method: "POST",
 headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
 });
 if (!r.ok) throw new Error();
 setMembers(prev => prev.map(m => m.id === member.id? {...m, status: action === "suspend"? "SUSPENDED": "ACTIVE" }: m));
 notify.success(member.status === "SUSPENDED"? (member.name + " activated"): (member.name + " suspended"));
 } catch {
 notify.error("Action failed. Try again.");
 } finally {
 setActionId(null);
 }
 }

 const statusColor = (s: string) => {
 if (s === "ACTIVE") return "bg-emerald-100 text-emerald-700";
 if (s === "SUSPENDED") return "bg-rose-100 text-rose-700";
 if (s === "TENTATIVE") return "bg-amber-100 text-amber-700";
 return "bg-ink-100 text-ink-700";
 };

 if (loading) {
 return (
 <div className="min-h-screen bg-ink-50 pb-24">
 <div className="bg-ink-900 h-16" />
 <main className="max-w-4xl mx-auto px-4 py-5 space-y-5">
        <div className="flex justify-end gap-2">
          <button onClick={() => navigate("/admin/officers")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Officers
          </button>
          <button onClick={() => navigate("/admin/events")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Events
          </button>
          <button onClick={() => navigate("/admin/approvals")} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition">
            Approvals
          </button>
          <button onClick={() => navigate("/admin/analytics")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
            📊 Analytics
          </button>
          <button onClick={() => navigate("/admin/alerts")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Alerts
          </button>
        </div>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
 {[1,2,3,4].map(i => (
 <div key={i} className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 animate-pulse">
 <div className="h-3 bg-ink-100 rounded w-1/3 mb-2" />
 <div className="h-8 bg-ink-100 rounded w-1/2 mb-1" />
 <div className="h-2 bg-ink-100 rounded w-2/3" />
 </div>
))}
 </div>
 <div className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100">
 <div className="h-4 bg-ink-100 rounded w-1/4 mb-4" />
 {[1,2,3].map(i => (
 <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
 <div className="w-10 h-10 rounded-full bg-ink-100" />
 <div className="flex-1">
 <div className="h-3 bg-ink-100 rounded w-1/2 mb-2" />
 <div className="h-2 bg-ink-100 rounded w-3/4" />
 </div>
 </div>
))}
 </div>
 </main>
 </div>
);
 }

 if (error) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-ink-50 p-6">
 <div className="max-w-md text-center">
 <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
 <p className="text-sm text-ink-700 mb-4">{error}</p>
 <button onClick={() => window.location.reload()} className="px-4 py-2 bg-ink-900 text-plu-yellow font-bold rounded-xl text-sm">
 Retry
 </button>
 </div>
 </div>
);
 }

 return (
 <div className="min-h-screen bg-ink-50 pb-24">
 <header className="bg-ink-900 sticky top-0 z-30 shadow-2xl border-b border-white/5">
 <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
 <button onClick={() => navigate("/dashboard")} className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 active:scale-95 transition">
 <ArrowLeft className="w-4 h-4" />
 </button>
 <div>
 <p className="text-[10px] font-black text-plu-yellow tracking-[0.2em] uppercase">Admin Panel</p>
 <p className="text-[10px] text-white/40 font-medium">System management</p>
 </div>
 </div>
 </header>

 <main className="max-w-4xl mx-auto px-4 py-5 space-y-5">
        <div className="flex justify-end gap-2">
          <button onClick={() => navigate("/admin/officers")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Officers
          </button>
          <button onClick={() => navigate("/admin/events")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Events
          </button>
          <button onClick={() => navigate("/admin/approvals")} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition">
            Approvals
          </button>
          <button onClick={() => navigate("/admin/analytics")} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition">
            📊 Analytics
          </button>
          <button onClick={() => navigate("/admin/alerts")} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Manage Alerts
          </button>
        </div>
 {/* Stats */}
 {stats && (
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
 <div className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 animate-fade-up">
 <div className="flex items-center justify-between mb-2">
 <Users className="w-5 h-5 text-plu-yellow" />
 <span className="text-[10px] font-bold text-ink-400 uppercase">Total</span>
 </div>
 <p className="text-2xl font-black text-ink-900">{stats.totalMembers}</p>
 <p className="text-[10px] text-ink-400">members</p>
 </div>
 <div className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 animate-fade-up" style={{ animationDelay: "80ms" }}>
 <div className="flex items-center justify-between mb-2">
 <Clock className="w-5 h-5 text-amber-500" />
 <span className="text-[10px] font-bold text-ink-400 uppercase">Pending</span>
 </div>
 <p className="text-2xl font-black text-amber-600">{stats.pendingReviews}</p>
 <p className="text-[10px] text-ink-400">photos to review</p>
 </div>
 <div className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 animate-fade-up" style={{ animationDelay: "160ms" }}>
 <div className="flex items-center justify-between mb-2">
 <CheckCircle2 className="w-5 h-5 text-emerald-500" />
 <span className="text-[10px] font-bold text-ink-400 uppercase">Active</span>
 </div>
 <p className="text-2xl font-black text-emerald-600">{stats.recentlyActive.active}</p>
 <p className="text-[10px] text-ink-400">active members</p>
 </div>
 <div className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 animate-fade-up" style={{ animationDelay: "240ms" }}>
 <div className="flex items-center justify-between mb-2">
 <MapPin className="w-5 h-5 text-violet-500" />
 <span className="text-[10px] font-bold text-ink-400 uppercase">Regions</span>
 </div>
 <p className="text-2xl font-black text-ink-900">{stats.activeRegions}</p>
 <p className="text-[10px] text-ink-400">regions covered</p>
 </div>
 </div>
)}

 {/* Pending review CTA */}
 {stats && stats.pendingReviews > 0 && (
 <button
 onClick={() => navigate("/review")}
 className="w-full bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 rounded-2xl p-4 flex items-center gap-3 hover:shadow-lg transition animate-fade-up"
 >
 <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
 <FileWarning className="w-5 h-5 text-amber-600" />
 </div>
 <div className="flex-1 text-left">
 <p className="text-sm font-bold text-amber-900">{stats.pendingReviews} photos awaiting review</p>
 <p className="text-xs text-amber-800/80">Tap to open the review queue</p>
 </div>
 </button>
)}

 {/* Members list */}
 <section className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100">
 <div className="flex items-center justify-between mb-3">
 <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] flex items-center gap-2">
 <Users className="w-4 h-4 text-plu-yellow" /> Members ({total})
 </h2>
 </div>
 <div className="relative mb-3">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
 <input
 value={search}
 onChange={e => { setSearch(e.target.value); setPage(1); }}
 placeholder="Search by name, PC, phone"
 className="w-full pl-9 pr-3 py-2.5 border border-ink-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-plu-yellow"
 />
 </div>

 {members.length === 0? (
 <div className="text-center py-8">
 <Users className="w-10 h-10 text-ink-300 mx-auto mb-2" />
 <p className="text-sm font-bold text-ink-700">No members found</p>
 <p className="text-xs text-ink-400">Try a different search</p>
 </div>
): (
 <div className="space-y-1">
 {members.map(m => (
 <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-ink-50 transition">
 <div className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center flex-shrink-0">
 <span className="text-xs font-black text-ink-700">{m.name.substring(0, 2).toUpperCase()}</span>
 </div>
 <div className="flex-1 min-w-0">
 <div className="flex items-center gap-2 flex-wrap">
 <p className="text-sm font-bold text-ink-900 truncate">{m.name}</p>
 {m.isAdmin && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-plu-yellow text-ink-900 font-black uppercase">Admin</span>}
 <span className={"text-[9px] px-1.5 py-0.5 rounded-full font-black uppercase " + statusColor(m.status)}>{m.status}</span>
 </div>
 <p className="text-[11px] text-ink-400 truncate">{m.pcNumber} {m.phone || "no phone"} {m.location}</p>
 </div>
 <button
 onClick={() => toggleSuspend(m)}
 disabled={actionId === m.id || m.isAdmin}
 className={"p-2 rounded-full transition " + (m.status === "SUSPENDED"? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100": "bg-rose-50 text-rose-600 hover:bg-rose-100") + " disabled:opacity-40"}
 title={m.isAdmin? "Cannot suspend admin": m.status === "SUSPENDED"? "Activate": "Suspend"}
 >
 {m.status === "SUSPENDED"? <UserCheck className="w-4 h-4" />: <Ban className="w-4 h-4" />}
 </button>
 </div>
))}
 </div>
)}

 {pages > 1 && (
 <div className="flex items-center justify-between mt-4 pt-3 border-t border-ink-100">
 <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="text-xs font-bold text-ink-700 disabled:opacity-40"> Prev</button>
 <span className="text-xs text-ink-400">Page {page} of {pages}</span>
 <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="text-xs font-bold text-ink-700 disabled:opacity-40">Next </button>
 </div>
)}
 </section>
 </main>
 </div>
);
}
