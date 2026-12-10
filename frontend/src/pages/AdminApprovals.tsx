import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import {
  ArrowLeft, CheckCircle, XCircle, Search, Shield, Users,
  MapPin, Phone, Clock, Loader2, Plus, Pause, Play, Ban
} from "lucide-react";

interface PendingMember {
  id: string;
  pcNumber: string;
  name: string;
  phone: string | null;
  email: string | null;
  location: string;
  region: string | null;
  status: string;
  createdAt: string;
  identityNumber: string | null;
}

interface Officer {
  id: string;
  poNumber: string;
  name: string;
  role: string;
  level: string;
  region: string | null;
  district: string | null;
  status: string;
  displayOrder: number;
}

interface AuditEntry {
  id: string;
  action: string;
  actorPc: string | null;
  targetPc: string | null;
  meta: any;
  createdAt: string;
}

function maskNIN(nin: string | null): string {
  if (!nin) return "-";
  if (nin.length <= 4) return nin;
  return nin.substring(0, 4) + "****" + nin.substring(nin.length - 4);
}

function fmtDate(iso: string): string {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return mins + "m ago";
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + "h ago";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function AdminApprovals() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [tab, setTab] = useState<"members" | "officers" | "audit">("members");
  const [pending, setPending] = useState<PendingMember[]>([]);
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [actionId, setActionId] = useState<string | null>(null);

  useEffect(function() { loadAll(); }, []);

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const [pendRes, offRes, auditRes] = await Promise.all([
        fetch(api("/admin/users?status=TENTATIVE&limit=200"), { headers: { Authorization: "Bearer " + token } }),
        fetch(api("/officers/admin/all?limit=200"), { headers: { Authorization: "Bearer " + token } }),
        fetch(api("/audit/recent?limit=50"), { headers: { Authorization: "Bearer " + token } }),
      ]);
      if (pendRes.ok) {
        const d = await pendRes.json();
        setPending(d.users || d.members || []);
      }
      if (offRes.ok) {
        const d = await offRes.json();
        setOfficers(d.officers || []);
      }
      if (auditRes.ok) {
        const d = await auditRes.json();
        setAudit(d.entries || d.audit || []);
      }
    } catch {
      setError("Could not load approval data");
    } finally {
      setLoading(false);
    }
  }

  async function approveMember(m: PendingMember) {
    if (!confirm("Approve " + m.name + " (" + m.pcNumber + ")?\n\nThey will become an active PLU member.")) return;
    setActionId(m.id);
    try {
      const r = await fetch(api("/admin/users/" + m.id + "/activate"), {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ reason: "Approved via Admin Approvals" }),
      });
      if (!r.ok) throw new Error();
      notify.success(m.name + " approved");
      setPending(prev => prev.filter(x => x.id !== m.id));
    } catch {
      notify.error("Approval failed");
    } finally {
      setActionId(null);
    }
  }

  async function rejectMember(m: PendingMember) {
    const reason = prompt("Reason for rejecting " + m.name + "? (required)");
    if (!reason) return;
    setActionId(m.id);
    try {
      const r = await fetch(api("/admin/users/" + m.id + "/suspend"), {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      if (!r.ok) throw new Error();
      notify.success(m.name + " rejected");
      setPending(prev => prev.filter(x => x.id !== m.id));
    } catch {
      notify.error("Rejection failed");
    } finally {
      setActionId(null);
    }
  }

  async function toggleOfficerStatus(o: Officer) {
    const action = o.status === "ACTIVE" ? "suspend" : "activate";
    if (!confirm(action === "suspend" ? "Suspend " + o.name + "?" : "Reactivate " + o.name + "?")) return;
    setActionId(o.id);
    try {
      const newStatus = o.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
      const r = await fetch(api("/officers/" + o.id), {
        method: "PATCH",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!r.ok) throw new Error();
      notify.success(o.name + " " + (action === "suspend" ? "suspended" : "reactivated"));
      setOfficers(prev => prev.map(x => x.id === o.id ? { ...x, status: newStatus } : x));
    } catch {
      notify.error("Failed");
    } finally {
      setActionId(null);
    }
  }

  async function retireOfficer(o: Officer) {
    if (!confirm("Retire " + o.name + " permanently?\n\nThey will be removed from the public directory.")) return;
    setActionId(o.id);
    try {
      const r = await fetch(api("/officers/" + o.id), {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      notify.success(o.name + " retired");
      setOfficers(prev => prev.map(x => x.id === o.id ? { ...x, status: "RETIRED" } : x));
    } catch {
      notify.error("Retire failed");
    } finally {
      setActionId(null);
    }
  }

  const filteredPending = pending.filter(m => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (m.name + m.pcNumber + (m.phone || "") + (m.region || "") + (m.location || "")).toLowerCase().includes(q);
  });

  const filteredOfficers = officers.filter(o => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (o.name + o.poNumber + o.role + (o.region || "") + (o.district || "")).toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <div className="bg-ink-900 h-16 flex items-center px-4">
        <button onClick={function() { navigate("/admin"); }} className="flex items-center gap-2 text-white">
          <ArrowLeft className="w-5 h-5" /> Back to Admin
        </button>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-5 space-y-4">
        <div>
          <h1 className="text-2xl font-black text-ink-900">Approvals</h1>
          <p className="text-sm text-ink-500 mt-1">Approve new members and manage officer PO numbers</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-ink-100 overflow-hidden">
          <div className="flex border-b border-ink-100">
            <button
              onClick={function() { setTab("members"); }}
              className={"flex-1 py-3 text-sm font-bold transition " + (tab === "members" ? "bg-plu-yellow text-ink-900" : "text-ink-600 hover:bg-ink-50")}
            >
              Pending Members ({pending.length})
            </button>
            <button
              onClick={function() { setTab("officers"); }}
              className={"flex-1 py-3 text-sm font-bold transition " + (tab === "officers" ? "bg-plu-yellow text-ink-900" : "text-ink-600 hover:bg-ink-50")}
            >
              Officers ({officers.length})
            </button>
            <button
              onClick={function() { setTab("audit"); }}
              className={"flex-1 py-3 text-sm font-bold transition " + (tab === "audit" ? "bg-plu-yellow text-ink-900" : "text-ink-600 hover:bg-ink-50")}
            >
              Audit Log
            </button>
          </div>

          <div className="p-4 border-b border-ink-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
              <input
                type="text"
                placeholder={tab === "members" ? "Search by name, PC, phone..." : tab === "officers" ? "Search by name, PO, role..." : "Search audit log..."}
                value={search}
                onChange={function(e) { setSearch(e.target.value); }}
                className="w-full pl-9 pr-3 py-2 border border-ink-200 rounded-lg text-sm"
              />
            </div>
          </div>

          {loading && (
            <div className="p-12 text-center text-ink-500 flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading...
            </div>
          )}

          {error && (
            <div className="p-4 bg-rose-50 text-rose-700 text-sm">{error}</div>
          )}

          {!loading && !error && tab === "members" && (
            <div className="divide-y divide-ink-100">
              {filteredPending.length === 0 && (
                <div className="p-12 text-center text-ink-400">
                  <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <p className="font-bold text-ink-700">No pending approvals</p>
                  <p className="text-sm mt-1">All members have been reviewed.</p>
                </div>
              )}
              {filteredPending.map(function(m) {
                return (
                  <div key={m.id} className="p-4 hover:bg-ink-50/50">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-ink-900">{m.name}</p>
                          <span className="font-mono text-xs text-ink-500 bg-ink-100 px-2 py-0.5 rounded">{m.pcNumber}</span>
                          <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded">TENTATIVE</span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-xs text-ink-500 flex-wrap">
                          {m.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{m.phone}</span>}
                          {m.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{m.location}{m.region ? ", " + m.region : ""}</span>}
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{fmtDate(m.createdAt)}</span>
                        </div>
                        {m.identityNumber && (
                          <p className="text-xs text-ink-400 mt-1 font-mono">NIN: {maskNIN(m.identityNumber)}</p>
                        )}
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={function() { rejectMember(m); }}
                          disabled={actionId === m.id}
                          className="px-3 py-2 bg-rose-100 text-rose-700 font-bold text-xs rounded-lg hover:bg-rose-200 disabled:opacity-50 flex items-center gap-1"
                        >
                          <XCircle className="w-4 h-4" /> Reject
                        </button>
                        <button
                          onClick={function() { approveMember(m); }}
                          disabled={actionId === m.id}
                          className="px-3 py-2 bg-emerald-600 text-white font-bold text-xs rounded-lg hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-1"
                        >
                          {actionId === m.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                          Approve
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {!loading && !error && tab === "officers" && (
            <div className="divide-y divide-ink-100">
              {filteredOfficers.length === 0 && (
                <div className="p-12 text-center text-ink-400">
                  <Users className="w-10 h-10 mx-auto mb-2 text-ink-300" />
                  <p className="font-bold text-ink-700">No officers</p>
                </div>
              )}
              {filteredOfficers.map(function(o) {
                const statusColor = o.status === "ACTIVE" ? "bg-emerald-100 text-emerald-700" : o.status === "RETIRED" ? "bg-ink-200 text-ink-500" : "bg-amber-100 text-amber-700";
                return (
                  <div key={o.id} className="p-4 hover:bg-ink-50/50">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-bold text-ink-900">{o.name}</p>
                          <span className="font-mono text-xs text-ink-500 bg-ink-100 px-2 py-0.5 rounded">{o.poNumber}</span>
                          <span className={"text-xs font-bold px-2 py-0.5 rounded " + statusColor}>{o.status}</span>
                        </div>
                        <p className="text-sm text-ink-600 mt-1">{o.role}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-ink-500 flex-wrap">
                          <span className="capitalize">{o.level}</span>
                          {o.region && <span>· {o.region}</span>}
                          {o.district && <span>· {o.district}</span>}
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0 flex-wrap">
                        {o.status !== "RETIRED" && (
                          <button
                            onClick={function() { toggleOfficerStatus(o); }}
                            disabled={actionId === o.id}
                            className={"px-3 py-2 font-bold text-xs rounded-lg disabled:opacity-50 flex items-center gap-1 " + (o.status === "ACTIVE" ? "bg-amber-100 text-amber-700 hover:bg-amber-200" : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200")}
                          >
                            {o.status === "ACTIVE" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                            {o.status === "ACTIVE" ? "Suspend" : "Activate"}
                          </button>
                        )}
                        {o.status !== "RETIRED" && (
                          <button
                            onClick={function() { retireOfficer(o); }}
                            disabled={actionId === o.id}
                            className="px-3 py-2 bg-ink-100 text-ink-700 font-bold text-xs rounded-lg hover:bg-ink-200 disabled:opacity-50 flex items-center gap-1"
                          >
                            <Ban className="w-4 h-4" /> Retire
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {!loading && !error && tab === "audit" && (
            <div className="divide-y divide-ink-100">
              {audit.length === 0 && (
                <div className="p-12 text-center text-ink-400">No audit entries</div>
              )}
              {audit.filter(function(a) {
                if (!search) return true;
                const q = search.toLowerCase();
                return (a.action + (a.actorPc || "") + (a.targetPc || "")).toLowerCase().includes(q);
              }).map(function(a) {
                return (
                  <div key={a.id} className="p-3 hover:bg-ink-50/50">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-sm font-bold text-ink-900">{a.action.replace(/_/g, " ")}</p>
                        <p className="text-xs text-ink-500 mt-0.5">
                          {a.actorPc} {a.targetPc && a.targetPc !== a.actorPc ? "→ " + a.targetPc : ""}
                        </p>
                      </div>
                      <span className="text-xs text-ink-400">{fmtDate(a.createdAt)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}