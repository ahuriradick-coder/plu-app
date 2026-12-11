import { useState, useEffect } from "react";
import { api , apiFetch} from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import {
  Users, Clock, MapPin, AlertCircle, CheckCircle2, Ban, UserCheck,
  FileWarning, Shield, TrendingUp, BarChart3, Bell, UserCog, Search
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

interface Stats {
  totalMembers: number;
  pendingReviews: number;
  activeRegions: number;
  recentlyActive: { active: number; inactive: number };
}

interface MemberRow {
  id: string;
  pcNumber: string;
  name: string;
  phone: string | null;
  location: string;
  status: string;
  isAdmin: boolean;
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

  useEffect(() => {
    const headers = { Authorization: "Bearer " + token };
    setLoading(true); setError("");
    Promise.all([
      apiFetch("/admin/stats?period=1m", { headers }).then(r => r.ok ? r.json() : Promise.reject()),
      apiFetch("/admin/users?page=" + page + "&limit=20" + (search ? "&q=" + encodeURIComponent(search) : ""), { headers }).then(r => r.ok ? r.json() : Promise.reject()),
    ]).then(([s, u]) => {
      setStats(s); setMembers(u.users || []); setTotal(u.total || 0); setPages(u.pages || 1);
    }).catch(() => setError("Could not load admin data."))
      .finally(() => setLoading(false));
  }, [page, search, token]);

  async function toggleSuspend(m: MemberRow) {
    const action = m.status === "SUSPENDED" ? "activate" : "suspend";
    if (!confirm(action === "suspend" ? "Suspend " + m.name + "?" : "Activate " + m.name + "?")) return;
    setActionId(m.id);
    try {
      const r = await apiFetch("/admin/users/" + m.id + "/" + action, {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      });
      if (!r.ok) throw new Error();
      setMembers(prev => prev.map(x => x.id === m.id ? { ...x, status: action === "suspend" ? "SUSPENDED" : "ACTIVE" } : x));
      notify.success(m.name + (action === "suspend" ? " suspended" : " activated"));
    } catch { notify.error("Action failed"); } finally { setActionId(null); }
  }

  const statusTone = (s: string) => s === "ACTIVE" ? "success" as const : s === "SUSPENDED" ? "error" as const : s === "TENTATIVE" ? "warning" as const : "neutral" as const;

  const quickLinks = [
    { label: "Officers",  path: "/admin/officers",  icon: UserCog,      color: "bg-info/10 text-info"      },
    { label: "Approvals", path: "/admin/officers",  icon: CheckCircle2, color: "bg-success/10 text-success" },
    { label: "Analytics", path: "/admin",           icon: BarChart3,    color: "bg-brand-yellow/20 text-black" },
    { label: "Alerts",    path: "/notifications",   icon: Bell,         color: "bg-error/10 text-error"    },
  ];

  if (loading) return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader icon={<Shield className="w-5 h-5" />} title="Admin Panel" description="System management" />
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[1,2,3,4].map(i => (
          <Card key={i}><CardBody>
            <div className="h-3 bg-surface-alt rounded w-1/3 mb-3 animate-pulse" />
            <div className="h-8 bg-surface-alt rounded w-1/2 mb-2 animate-pulse" />
            <div className="h-2 bg-surface-alt rounded w-2/3 animate-pulse" />
          </CardBody></Card>
        ))}
      </div>
    </div>
  );

  if (error) return (
    <Card><CardBody>
      <div className="text-center py-6">
        <AlertCircle className="w-12 h-12 text-error mx-auto mb-3" />
        <p className="text-sm text-muted mb-4">{error}</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    </CardBody></Card>
  );

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader icon={<Shield className="w-5 h-5" />} title="Admin Panel" description="Manage members, approvals, and system activity." />

      {/* ===== Quick link chips ===== */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {quickLinks.map((ql, i) => (
          <button
            key={ql.label}
            onClick={() => navigate(ql.path)}
            className={`animate-stagger-${i + 1} flex items-center gap-2 p-3 bg-surface border border-border rounded-lg hover:border-accent/40 hover:shadow-md hover:-translate-y-0.5 transition-all text-left group`}
          >
            <div className={`p-2.5 rounded-control ${ql.color} group-hover:scale-105 transition-transform`}>
              <ql.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-text truncate">{ql.label}</p>
              <p className="text-[11px] text-subtle">Manage</p>
            </div>
          </button>
        ))}
      </div>

      {/* ===== Stat cards with color tints ===== */}
      {stats && (
        <div className="grid grid-cols-2 gap-2 mb-4">
          <Card className="relative overflow-hidden bg-gradient-to-br from-info/5 to-transparent border-info/20">
            <CardBody>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-control bg-info/10 text-info"><Users className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-info uppercase tracking-wider">Total</span>
              </div>
              <p className="text-3xl font-black text-text tabular-nums leading-none">{stats.totalMembers.toLocaleString()}</p>
              <p className="text-[11px] text-muted mt-1">members</p>
            </CardBody>
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-br from-warning/5 to-transparent border-warning/20">
            <CardBody>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-control bg-warning/10 text-warning"><Clock className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-warning uppercase tracking-wider">Pending</span>
              </div>
              <p className="text-3xl font-black text-warning tabular-nums leading-none">{stats.pendingReviews}</p>
              <p className="text-[11px] text-muted mt-1">photos</p>
            </CardBody>
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-br from-success/5 to-transparent border-success/20">
            <CardBody>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-control bg-success/10 text-success"><CheckCircle2 className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-success uppercase tracking-wider">Active</span>
              </div>
              <p className="text-3xl font-black text-success tabular-nums leading-none">{stats.recentlyActive.active}</p>
              <p className="text-[11px] text-muted mt-1">members</p>
            </CardBody>
          </Card>

          <Card className="relative overflow-hidden bg-gradient-to-br from-brand-yellow/10 to-transparent border-brand-yellow/30">
            <CardBody>
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-control bg-brand-yellow/20 text-black"><MapPin className="w-5 h-5" /></div>
                <span className="text-[10px] font-bold text-black uppercase tracking-wider">Regions</span>
              </div>
              <p className="text-3xl font-black text-text tabular-nums leading-none">{stats.activeRegions}</p>
              <p className="text-[11px] text-muted mt-1">covered</p>
            </CardBody>
          </Card>
        </div>
      )}

      {/* ===== Alert bar ===== */}
      {stats && stats.pendingReviews > 0 && (
        <button
          onClick={() => navigate("/admin")}
          className="w-full bg-gradient-to-r from-warning/15 via-warning/10 to-transparent border border-warning/40 rounded-lg p-3 flex items-center gap-4 hover:from-warning/20 hover:shadow-md transition-all mb-4 text-left group"
        >
          <div className="p-3 rounded-full bg-warning text-white shadow-md shrink-0">
            <FileWarning className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-base font-bold text-text">{stats.pendingReviews} photos awaiting review</p>
            <p className="text-xs text-muted mt-0.5">Tap to open the review queue and approve submissions.</p>
          </div>
          <div className="text-warning font-bold text-sm group-hover:translate-x-1 transition-transform">Open →</div>
        </button>
      )}

      {/* ===== Members list ===== */}
      <Card>
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text flex items-center gap-2">
              <div className="p-2 rounded-control bg-brand-yellow/20"><Users className="w-4 h-4 text-black" /></div>
              Members Directory
            </h2>
            <Badge tone="accent">{total.toLocaleString()} total</Badge>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-subtle pointer-events-none" />
            <input
              placeholder="Search by name, PC number, or phone..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              className="w-full h-11 pl-10 pr-3 bg-surface-alt border border-border rounded-control text-sm text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition"
            />
          </div>
        </div>

        {members.length === 0 ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface-alt flex items-center justify-center">
              <Users className="w-8 h-8 text-subtle" />
            </div>
            <p className="font-bold text-text mb-1">No members found</p>
            <p className="text-sm text-muted">Try adjusting your search.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {members.map((m, i) => {
              const initials = m.name.substring(0, 2).toUpperCase();
              const isSuspended = m.status === "SUSPENDED";
              return (
                <div key={m.id} className={`animate-stagger-${Math.min(i + 1, 6)} flex items-center gap-4 p-4 hover:bg-surface-alt/60 transition-colors group`}>
                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-sm shrink-0 ring-2 ${
                    m.isAdmin ? "bg-brand-yellow text-black ring-brand-yellow/40" :
                    isSuspended ? "bg-error/10 text-error ring-error/20" :
                    "bg-info/10 text-info ring-info/20"
                  }`}>
                    {initials}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-sm font-bold text-text truncate">{m.name}</p>
                      {m.isAdmin && <Badge tone="accent">Admin</Badge>}
                      <Badge tone={statusTone(m.status)}>{m.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-subtle flex-wrap">
                      <span className="font-mono font-semibold text-muted">{m.pcNumber}</span>
                      {m.phone && <><span className="opacity-40">·</span><span>{m.phone}</span></>}
                      <span className="opacity-40">·</span>
                      <span className="flex items-center gap-2"><MapPin className="w-3 h-3" />{m.location}</span>
                    </div>
                  </div>

                  {/* Action */}
                  <button
                    onClick={() => toggleSuspend(m)}
                    disabled={actionId === m.id || m.isAdmin}
                    className={`p-2.5 rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                      isSuspended
                        ? "bg-success/10 text-success hover:bg-success/20"
                        : "bg-error/10 text-error hover:bg-error/20"
                    }`}
                    title={m.isAdmin ? "Cannot suspend admin" : isSuspended ? "Activate" : "Suspend"}
                  >
                    {isSuspended ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="p-4 border-t border-border flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</Button>
            <span className="text-sm text-muted">Page {page} of {pages}</span>
            <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next →</Button>
          </div>
        )}
      </Card>
      <div className="h-24" />
    </div>
  );
}








