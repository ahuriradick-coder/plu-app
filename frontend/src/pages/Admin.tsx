import { useState, useEffect } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import {
  Users, Clock, MapPin, AlertCircle, CheckCircle2, Ban, UserCheck,
  FileWarning, Shield, Calendar, TrendingUp, BarChart3, Bell, UserCog
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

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
      fetch(api("/admin/stats?period=1m"), { headers }).then(r => r.ok ? r.json() : Promise.reject()),
      fetch(api("/admin/users?page=" + page + "&limit=20" + (search ? "&q=" + encodeURIComponent(search) : "")), { headers }).then(r => r.ok ? r.json() : Promise.reject()),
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
      const r = await fetch(api("/admin/users/" + m.id + "/" + action), {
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
    { label: "Officers",  path: "/admin/officers",  icon: UserCog },
    { label: "Approvals", path: "/admin/officers",  icon: CheckCircle2 },
    { label: "Analytics", path: "/admin",           icon: BarChart3 },
    { label: "Alerts",    path: "/notifications",   icon: Bell },
  ];

  if (loading) return (
    <div className="animate-page-in">
      <PageHeader icon={<Shield className="w-5 h-5" />} title="Admin Panel" description="System management" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">{[1,2,3,4].map(i => <Card key={i}><CardBody><div className="h-3 bg-surface-alt rounded w-1/3 mb-2 animate-pulse" /><div className="h-8 bg-surface-alt rounded w-1/2 animate-pulse" /></CardBody></Card>)}</div>
    </div>
  );

  if (error) return <Card><CardBody><div className="text-center py-8"><AlertCircle className="w-12 h-12 text-error mx-auto mb-3" /><p className="text-sm text-muted mb-4">{error}</p><Button onClick={() => window.location.reload()}>Retry</Button></div></CardBody></Card>;

  return (
    <div className="animate-page-in">
      <PageHeader icon={<Shield className="w-5 h-5" />} title="Admin Panel" description="Manage members, approvals, and system activity." />

      <div className="flex flex-wrap gap-2 mb-6">
        {quickLinks.map(ql => (
          <Button key={ql.label} variant="secondary" size="sm" onClick={() => navigate(ql.path)}>
            <ql.icon className="w-4 h-4" /> {ql.label}
          </Button>
        ))}
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card><CardBody><div className="flex items-center justify-between mb-2"><Users className="w-5 h-5 text-accent" /><span className="text-[10px] font-bold text-subtle uppercase">Total</span></div><p className="text-2xl font-extrabold text-text tabular-nums">{stats.totalMembers.toLocaleString()}</p><p className="text-[11px] text-subtle">members</p></CardBody></Card>
          <Card><CardBody><div className="flex items-center justify-between mb-2"><Clock className="w-5 h-5 text-warning" /><span className="text-[10px] font-bold text-subtle uppercase">Pending</span></div><p className="text-2xl font-extrabold text-warning tabular-nums">{stats.pendingReviews}</p><p className="text-[11px] text-subtle">photos</p></CardBody></Card>
          <Card><CardBody><div className="flex items-center justify-between mb-2"><CheckCircle2 className="w-5 h-5 text-success" /><span className="text-[10px] font-bold text-subtle uppercase">Active</span></div><p className="text-2xl font-extrabold text-success tabular-nums">{stats.recentlyActive.active}</p><p className="text-[11px] text-subtle">members</p></CardBody></Card>
          <Card><CardBody><div className="flex items-center justify-between mb-2"><MapPin className="w-5 h-5 text-info" /><span className="text-[10px] font-bold text-subtle uppercase">Regions</span></div><p className="text-2xl font-extrabold text-text tabular-nums">{stats.activeRegions}</p><p className="text-[11px] text-subtle">covered</p></CardBody></Card>
        </div>
      )}

      {stats && stats.pendingReviews > 0 && (
        <button onClick={() => navigate("/admin")} className="w-full bg-warning/5 border border-warning/30 rounded-card p-4 flex items-center gap-3 hover:bg-warning/10 transition mb-6 text-left">
          <div className="p-2 rounded-full bg-warning/20"><FileWarning className="w-5 h-5 text-warning" /></div>
          <div className="flex-1"><p className="text-sm font-bold text-text">{stats.pendingReviews} photos awaiting review</p><p className="text-xs text-muted">Tap to open the review queue</p></div>
        </button>
      )}

      <Card>
        <CardBody>
          <h2 className="text-sm font-bold text-text flex items-center gap-2 mb-4"><Users className="w-4 h-4 text-accent" /> Members ({total.toLocaleString()})</h2>
          <Input placeholder="Search by name, PC, phone" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />

          {members.length === 0 ? (
            <div className="text-center py-8"><Users className="w-10 h-10 text-subtle mx-auto mb-2" /><p className="text-sm font-bold text-text">No members found</p></div>
          ) : (
            <div className="divide-y divide-border mt-4">
              {members.map(m => (
                <div key={m.id} className="flex items-center gap-3 py-3">
                  <div className="w-10 h-10 rounded-full bg-surface-alt flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-muted">{m.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-text truncate">{m.name}</p>
                      {m.isAdmin && <Badge tone="accent">Admin</Badge>}
                      <Badge tone={statusTone(m.status)}>{m.status}</Badge>
                    </div>
                    <p className="text-[11px] text-subtle truncate">{m.pcNumber} · {m.phone || "no phone"} · {m.location}</p>
                  </div>
                  <button onClick={() => toggleSuspend(m)} disabled={actionId === m.id || m.isAdmin}
                    className={"p-2 rounded-full transition disabled:opacity-40 " + (m.status === "SUSPENDED" ? "bg-success/10 text-success" : "bg-error/10 text-error")}>
                    {m.status === "SUSPENDED" ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex justify-between items-center mt-4 pt-3 border-t border-border">
              <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</Button>
              <span className="text-xs text-muted">Page {page} of {pages}</span>
              <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next →</Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
