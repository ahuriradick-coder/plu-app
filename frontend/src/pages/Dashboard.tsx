import { useNavigate } from "react-router-dom";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  FileText, Users, Calendar, Award, TrendingUp, ArrowRight
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

interface StatDef {
  label: string;
  value: string;
  trend: string;
  icon: any;
  tone: "info" | "accent" | "error" | "success";
}

export default function Dashboard() {
  const navigate = useNavigate();

  const stats: StatDef[] = [
    { label: "Total Cadres",     value: "124,592", trend: "+12.5%",         icon: Users,        tone: "info"    },
    { label: "Active Regions",   value: "42 / 45", trend: "93%",            icon: MapPin,       tone: "accent"  },
    { label: "Pending Reports",  value: "18",      trend: "Action needed",  icon: ShieldAlert,  tone: "error"   },
    { label: "Verified Members", value: "98,201",  trend: "+8.2%",          icon: CheckCircle2, tone: "success" },
  ];

  const toneClasses: Record<string, { pill: string; text: string; ring: string }> = {
    info:    { pill: "bg-info/10",    text: "text-info",    ring: "ring-info/20" },
    accent:  { pill: "bg-accent/10",  text: "text-accent",  ring: "ring-accent/20" },
    error:   { pill: "bg-error/10",   text: "text-error",   ring: "ring-error/20" },
    success: { pill: "bg-success/10", text: "text-success", ring: "ring-success/20" },
  };

  const quickActions = [
    { label: "Verify a Member",         path: "/verify",           icon: Shield },
    { label: "Bulk Import Cadres",      path: "/admin/bulk-import", icon: Users },
    { label: "View National Analytics", path: "/admin/analytics",   icon: TrendingUp },
  ];

  return (
    <div className="animate-page-in">

      {/* ---------- HEADER ---------- */}
      <PageHeader
        title="Command Center"
        description="Welcome back, Administrator. Here is the national overview."
        actions={
          <Button variant="danger" onClick={() => navigate("/report")} className="btn-press">
            <ShieldAlert className="w-4 h-4" /> Report Corruption
          </Button>
        }
      />

      {/* ---------- STATS GRID ---------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => {
          const t = toneClasses[s.tone];
          return (
            <Card
              key={s.label}
              className={`card-lift animate-stagger-${i + 1} overflow-hidden`}
            >
              <CardBody>
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-control ${t.pill} ring-1 ${t.ring}`}>
                    <s.icon className={`w-5 h-5 ${t.text}`} />
                  </div>
                  <Badge tone={s.tone}>{s.trend}</Badge>
                </div>
                <p className="text-xs uppercase tracking-wider text-subtle font-bold mb-1">{s.label}</p>
                <p className="text-3xl font-extrabold text-text tabular-nums">{s.value}</p>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {/* ---------- MAIN GRID ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ============ LEFT COLUMN (1/3) ============ */}
        <div className="space-y-6 animate-stagger-3">

          {/* Membership Card Widget */}
          <Card
            className="card-lift cursor-pointer border-accent/30 bg-gradient-to-br from-surface to-surface-alt relative overflow-hidden group"
            onClick={() => navigate("/my-card")}
          >
            <div className="absolute -right-8 -top-8 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity pointer-events-none">
              <Shield className="w-48 h-48 text-accent" />
            </div>
            <CardBody className="relative">
              <p className="text-accent font-bold text-[11px] tracking-[0.15em] uppercase mb-1">
                Patriotic League of Uganda
              </p>
              <h2 className="text-text font-extrabold text-xl mb-6">Membership Card</h2>

              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-subtle uppercase font-bold tracking-wider mb-0.5">Name</p>
                  <p className="font-bold text-text text-[15px]">PLU System Administrator</p>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-subtle uppercase font-bold tracking-wider mb-0.5">PC Number</p>
                    <p className="font-mono text-accent font-bold">PC-100019</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-subtle uppercase font-bold tracking-wider mb-0.5">Status</p>
                    <Badge tone="success">Verified</Badge>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-1 text-accent text-sm font-bold group-hover:gap-2 transition-all">
                View full card <ArrowRight className="w-4 h-4" />
              </div>
            </CardBody>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardBody>
              <h3 className="text-sm font-bold text-text flex items-center gap-2 mb-4">
                <FileText className="w-4 h-4 text-info" /> Quick Actions
              </h3>
              <div className="space-y-1.5">
                {quickActions.map(a => (
                  <button
                    key={a.path}
                    onClick={() => navigate(a.path)}
                    className="btn-press w-full flex items-center justify-between p-3 rounded-control bg-surface-alt hover:bg-accent/5 border border-border hover:border-accent/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded bg-surface border border-border group-hover:border-accent/30 transition-colors">
                        <a.icon className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
                      </div>
                      <span className="text-sm font-semibold text-text">{a.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>

        </div>

        {/* ============ RIGHT COLUMN (2/3) ============ */}
        <div className="lg:col-span-2 space-y-6 animate-stagger-4">

          {/* Broadcasts header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-text">National Broadcasts</h2>
              <p className="text-sm text-muted mt-0.5">Latest directives and alerts</p>
            </div>
            <button className="text-sm text-accent font-bold hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Directive */}
          <Card className="card-lift cursor-pointer border-l-4 border-l-accent overflow-hidden group">
            <CardBody>
              <div className="flex justify-between items-start mb-3">
                <Badge tone="accent">Directive</Badge>
                <span className="text-xs text-subtle font-medium">Today, 08:00 AM</span>
              </div>
              <h3 className="text-xl font-extrabold text-text mb-2 group-hover:text-accent transition-colors">
                National Membership Drive Phase 2
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4">
                All Regional Coordinators must submit their weekly registration numbers by Friday 5 PM.
                The new digital verification system is now mandatory for all new cadres.
              </p>
              <div className="flex items-center gap-1.5 text-sm text-accent font-bold">
                Read Full Directive <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardBody>
          </Card>

          {/* Security Alert */}
          <Card className="card-lift cursor-pointer border-l-4 border-l-error overflow-hidden group">
            <CardBody>
              <div className="flex justify-between items-start mb-3">
                <Badge tone="error">Security Alert</Badge>
                <span className="text-xs text-subtle font-medium">Yesterday</span>
              </div>
              <h3 className="text-xl font-extrabold text-text mb-2 group-hover:text-error transition-colors">
                Update on Election Integrity Measures
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4">
                A new task force has been deployed to the Eastern region to monitor electoral malpractice.
                Members are urged to use the anonymous reporting tool.
              </p>
              <div className="flex items-center gap-1.5 text-sm text-error font-bold">
                Go to Reporting Tool <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardBody>
          </Card>

          {/* Bottom mini cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="card-lift cursor-pointer group" onClick={() => navigate("/events")}>
              <CardBody>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-control bg-warning/10 ring-1 ring-warning/20 shrink-0">
                    <Calendar className="w-5 h-5 text-warning" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-text text-[15px]">Upcoming Events</p>
                    <p className="text-xs text-muted mt-0.5">3 this week</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
              </CardBody>
            </Card>

            <Card className="card-lift cursor-pointer group" onClick={() => navigate("/rewards")}>
              <CardBody>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-control bg-success/10 ring-1 ring-success/20 shrink-0">
                    <Award className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-text text-[15px]">Your Rewards</p>
                    <p className="text-xs text-muted mt-0.5">2,500 Points</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
              </CardBody>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
