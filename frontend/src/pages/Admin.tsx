import { useState, useEffect } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import {
  Users, Clock, MapPin, Search, AlertCircle, CheckCircle2, Ban, UserCheck, FileWarning
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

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
      fetch(api("/admin/stats?period=1m"), { headers }).then(r => r.ok ? r.json() : Promise.reject("stats")),
      fetch(api("/admin/users?page=") + page + "&limit=" + limit + (search ? "&q=" + encodeURIComponent(search) : ""), { headers })
        .then(r => r.ok ? r.json() : Promise.reject("users")),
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
    const action = member.status === "SUSPENDED" ? "activate" : "suspend";
    if (!confirm(action === "suspend" ? "Suspend " + member.name + "?" : "Activate " + member.name + "?")) return;
    setActionId(member.id);
    try {
      const r = await fetch(api("/admin/users/") + member.id + "/" + action, {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      });
      if (!r.ok) throw new Error();
      setMembers(prev => prev.map(m => m.id === member.id ? { ...m, status: action === "suspend" ? "SUSPENDED" : "ACTIVE" } : m));
      notify.success(member.status === "SUSPENDED" ? (member.name + " activated") : (member.name + " suspended"));
    } catch {
      notify.error("Action failed. Try again.");
    } finally {
      setActionId(null);
    }
  }

  const statusTone = (s: string) => {
    if (s === "ACTIVE")    return "success" as const;
    if (s === "SUSPENDED") return "error"   as const;
    if (s === "TENTATIVE") return "warning" as const;
    return "neutral" as const;
  };

  if (loading) {
    return (
      <>
        <PageHeader title="Admin Panel" description="System management" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[1,2,3,4].map(i => (
            <Card key={i}><CardBody>
              <div className="h-3 bg-surface-alt rounded w-1/3 mb-2 animate-pulse" />
              <div className="h-8 bg-surface-alt rounded w-1/2 mb-1 animate-pulse" />
              <div className="h-2 bg-surface-alt rounded w-2/3 animate-pulse" />
            </CardBody></Card>
          ))}
        </div>
        <Card><CardBody>
          {[1,2,3].map(i => (
            <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-surface-alt" />
              <div className="flex-1">
                <div className="h-3 bg-surface-alt rounded w-1/2 mb-2" />
                <div className="h-2 bg-surface-alt rounded w-3/4" />
              </div>
            </div>
          ))}
        </CardBody></Card>
      </>
    );
  }

  if (error) {
    return (
      <Card>
        <CardBody>
          <div className="max-w-md mx-auto text-center py-6">
            <AlertCircle className="w-12 h-12 text-error mx-auto mb-3" />
            <p className="text-sm text-muted mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <PageHeader
        title="Admin Panel"
        description="System management"
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => navigate("/admin/officers")}>Manage Officers</Button>
            <Button variant="secondary" size="sm" onClick={() => navigate("/admin/events")}>Manage Events</Button>
            <Button size="sm" onClick={() => navigate("/admin/approvals")}>Approvals</Button>
            <Button size="sm" onClick={() => navigate("/admin/analytics")}>Analytics</Button>
            <Button variant="secondary" size="sm" onClick={() => navigate("/admin/alerts")}>Manage Alerts</Button>
          </div>
        }
      />

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Card><CardBody>
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-[10px] font-bold text-subtle uppercase">Total</span>
            </div>
            <p className="text-2xl font-black text-text">{stats.totalMembers}</p>
            <p className="text-[10px] text-subtle">members</p>
          </CardBody></Card>
          <Card><CardBody>
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-warning" />
              <span className="text-[10px] font-bold text-subtle uppercase">Pending</span>
            </div>
            <p className="text-2xl font-black text-warning">{stats.pendingReviews}</p>
            <p className="text-[10px] text-subtle">photos to review</p>
          </CardBody></Card>
          <Card><CardBody>
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <span className="text-[10px] font-bold text-subtle uppercase">Active</span>
            </div>
            <p className="text-2xl font-black text-success">{stats.recentlyActive.active}</p>
            <p className="text-[10px] text-subtle">active members</p>
          </CardBody></Card>
          <Card><CardBody>
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-5 h-5 text-info" />
              <span className="text-[10px] font-bold text-subtle uppercase">Regions</span>
            </div>
            <p className="text-2xl font-black text-text">{stats.activeRegions}</p>
            <p className="text-[10px] text-subtle">regions covered</p>
          </CardBody></Card>
        </div>
      )}

      {stats && stats.pendingReviews > 0 && (
        <button
          onClick={() => navigate("/review")}
          className="w-full bg-warning/5 border border-warning/30 rounded-card p-4 flex items-center gap-3 hover:shadow-lg transition mb-6"
        >
          <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
            <FileWarning className="w-5 h-5 text-warning" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-bold text-text">{stats.pendingReviews} photos awaiting review</p>
            <p className="text-xs text-muted">Tap to open the review queue</p>
          </div>
        </button>
      )}

      <Card>
        <CardBody>
          <h2 className="text-xs font-black text-muted uppercase tracking-wider flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-accent" /> Members ({total})
          </h2>
          <div className="mb-3">
            <Input
              placeholder="Search by name, PC, phone"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>

          {members.length === 0 ? (
            <div className="text-center py-8">
              <Users className="w-10 h-10 text-subtle mx-auto mb-2" />
              <p className="text-sm font-bold text-text">No members found</p>
              <p className="text-xs text-subtle">Try a different search</p>
            </div>
          ) : (
            <div className="space-y-1">
              {members.map(m => (
                <div key={m.id} className="flex items-center gap-3 p-3 rounded-card hover:bg-surface-alt transition">
                  <div className="w-10 h-10 rounded-full bg-surface-alt flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-text">{m.name.substring(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-text truncate">{m.name}</p>
                      {m.isAdmin && <Badge tone="accent">Admin</Badge>}
                      <Badge tone={statusTone(m.status)}>{m.status}</Badge>
                    </div>
                    <p className="text-[11px] text-subtle truncate">{m.pcNumber} · {m.phone || "no phone"} · {m.location}</p>
                  </div>
                  <button
                    onClick={() => toggleSuspend(m)}
                    disabled={actionId === m.id || m.isAdmin}
                    className={"p-2 rounded-full transition disabled:opacity-40 " + (m.status === "SUSPENDED" ? "bg-success/10 text-success hover:bg-success/20" : "bg-error/10 text-error hover:bg-error/20")}
                    title={m.isAdmin ? "Cannot suspend admin" : m.status === "SUSPENDED" ? "Activate" : "Suspend"}
                  >
                    {m.status === "SUSPENDED" ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</Button>
              <span className="text-xs text-muted">Page {page} of {pages}</span>
              <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next</Button>
            </div>
          )}
        </CardBody>
      </Card>
    </>
  );
}
