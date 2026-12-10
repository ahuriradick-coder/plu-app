import { useState, useEffect } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { Users, Clock, MapPin, AlertCircle, CheckCircle2, Ban, UserCheck, FileWarning, Calendar, TrendingUp } from "lucide-react";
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[1,2,3,4].map(i => (
            <Card key={i}><CardBody>
              <div className="h-3 bg-surface-alt rounded w-1/3 mb-3 animate-pulse" />
              <div className="h-8 bg-surface-alt rounded w-1/2 mb-2 animate-pulse" />
              <div className="h-2 bg-surface-alt rounded w-2/3 animate-pulse" />
            </CardBody></Card>
          ))}
        </div>
      </>
    );
  }

  if (error) {
    return (
      <Card>
        <CardBody>
          <div className="max-w-md mx-auto text-center py-10">
            <AlertCircle className="w-12 h-12 text-error mx-auto mb-4" />
            <p className="text-sm text-muted mb-6">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="animate-page-in">
      <PageHeader
        title="Admin Panel"
        description="System management and oversight"
        actions={
          <Button variant="secondary" size="sm" onClick={() => navigate("/review")}>
            <FileWarning className="w-4 h-4" /> Review Queue
          </Button>
        }
      />

      {/* Nav Grid - Replaces broken buttons */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        <Button variant="secondary" onClick={() => navigate("/admin/officers")} className="w-full h-auto py-3 flex-col gap-2">
          <Users className="w-5 h-5 text-accent" /> <span>Officers</span>
        </Button>
        <Button variant="secondary" onClick={() => navigate("/admin/events")} className="w-full h-auto py-3 flex-col gap-2">
          <Calendar className="w-5 h-5 text-warning" /> <span>Events</span>
        </Button>
        <Button variant="secondary" onClick={() => navigate("/admin/approvals")} className="w-full h-auto py-3 flex-col gap-2">
          <CheckCircle2 className="w-5 h-5 text-success" /> <span>Approvals</span>
        </Button>
        <Button variant="secondary" onClick={() => navigate("/admin/analytics")} className="w-full h-auto py-3 flex-col gap-2">
          <TrendingUp className="w-5 h-5 text-info" /> <span>Analytics</span>
        </Button>
        <Button variant="secondary" onClick={() => navigate("/admin/alerts")} className="w-full h-auto py-3 flex-col gap-2">
          <AlertCircle className="w-5 h-5 text-error" /> <span>Alerts</span>
        </Button>
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-lift"><CardBody>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-control bg-info/10 text-info"><Users className="w-5 h-5" /></div>
            </div>
            <p className="text-xs text-subtle uppercase font-bold mb-1">Total Members</p>
            <p className="text-3xl font-extrabold text-text tabular-nums">{stats.totalMembers.toLocaleString()}</p>
          </CardBody></Card>
          <Card className="card-lift"><CardBody>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-control bg-warning/10 text-warning"><Clock className="w-5 h-5" /></div>
            </div>
            <p className="text-xs text-subtle uppercase font-bold mb-1">Pending Reviews</p>
            <p className="text-3xl font-extrabold text-warning tabular-nums">{stats.pendingReviews}</p>
          </CardBody></Card>
          <Card className="card-lift"><CardBody>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-control bg-success/10 text-success"><CheckCircle2 className="w-5 h-5" /></div>
            </div>
            <p className="text-xs text-subtle uppercase font-bold mb-1">Active Users</p>
            <p className="text-3xl font-extrabold text-success tabular-nums">{stats.recentlyActive.active.toLocaleString()}</p>
          </CardBody></Card>
          <Card className="card-lift"><CardBody>
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-control bg-accent/10 text-accent"><MapPin className="w-5 h-5" /></div>
            </div>
            <p className="text-xs text-subtle uppercase font-bold mb-1">Regions Covered</p>
            <p className="text-3xl font-extrabold text-text tabular-nums">{stats.activeRegions}</p>
          </CardBody></Card>
        </div>
      )}

      {/* Pending Review Alert */}
      {stats && stats.pendingReviews > 0 && (
        <button
          onClick={() => navigate("/review")}
          className="w-full bg-warning/5 border border-warning/30 rounded-card p-4 flex items-center gap-4 hover:bg-warning/10 transition-colors mb-8 text-left"
        >
          <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
            <FileWarning className="w-5 h-5 text-warning" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-text">{stats.pendingReviews} photos awaiting review</p>
            <p className="text-xs text-muted">Tap to open the review queue and approve submissions.</p>
          </div>
        </button>
      )}

      {/* Members List */}
      <Card>
        <CardBody className="p-0">
          <div className="p-5 border-b border-border">
            <h2 className="text-lg font-bold text-text mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" /> Members Directory ({total.toLocaleString()})
            </h2>
            <Input
              placeholder="Search by name, PC number, or phone..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>

          {members.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-subtle mx-auto mb-3" />
              <p className="font-bold text-text mb-1">No members found</p>
              <p className="text-sm text-muted">Try adjusting your search.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {members.map(m => (
                <div key={m.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-surface-alt/50 transition-colors">
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center shrink-0 border border-border">
                      <span className="text-sm font-black text-muted">{m.name.substring(0, 2).toUpperCase()}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="text-sm font-bold text-text truncate">{m.name}</p>
                        {m.isAdmin && <Badge tone="accent">Admin</Badge>}
                        <Badge tone={statusTone(m.status)}>{m.status}</Badge>
                      </div>
                      <p className="text-xs text-subtle truncate">
                        {m.pcNumber} &nbsp;·&nbsp; {m.phone || "No phone"} &nbsp;·&nbsp; {m.location}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 ml-16 sm:ml-0">
                    <button
                      onClick={() => toggleSuspend(m)}
                      disabled={actionId === m.id || m.isAdmin}
                      className={"p-2.5 rounded-full transition disabled:opacity-40 " + (m.status === "SUSPENDED" ? "bg-success/10 text-success hover:bg-success/20" : "bg-error/10 text-error hover:bg-error/20")}
                      title={m.isAdmin ? "Cannot suspend admin" : m.status === "SUSPENDED" ? "Activate" : "Suspend"}
                    >
                      {m.status === "SUSPENDED" ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {pages > 1 && (
            <div className="p-5 border-t border-border flex items-center justify-between">
              <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</Button>
              <span className="text-sm text-muted">Page {page} of {pages}</span>
              <Button variant="secondary" size="sm" onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>Next →</Button>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
