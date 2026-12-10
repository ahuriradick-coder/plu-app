import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  FileText, Users, Calendar, Award, TrendingUp, ArrowRight, Activity
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth() as any;
  const userName = user?.name || "PLU Administrator";
  const firstName = userName.split(" ")[0];
  const pcNumber = user?.pcNumber || "PC-100019";

  const stats = [
    { label: "Total Cadres",     value: "124,592", trend: "+12.5%", icon: Users,        tone: "info"    as const, bar: "bg-info" },
    { label: "Active Regions",   value: "42 / 45", trend: "93%",    icon: MapPin,       tone: "accent"  as const, bar: "bg-brand-yellow" },
    { label: "Pending Reports",  value: "18",      trend: "Urgent", icon: ShieldAlert,  tone: "error"   as const, bar: "bg-error" },
    { label: "Verified Members", value: "98,201",  trend: "+8.2%",  icon: CheckCircle2, tone: "success" as const, bar: "bg-success" },
  ];

  const toneBg: Record<string, string> = {
    info: "bg-info/10 text-info", accent: "bg-brand-yellow/20 text-text",
    error: "bg-error/10 text-error", success: "bg-success/10 text-success",
  };

  const quickActions = [
    { label: "Verify a Member",         path: "/verify",            icon: Shield },
    { label: "Bulk Import Cadres",      path: "/admin",             icon: Users },
    { label: "View National Analytics", path: "/admin",             icon: TrendingUp },
  ];

  const activity = [
    { icon: CheckCircle2, text: "You verified 3 members today",     time: "2h ago",  color: "text-success bg-success/10" },
    { icon: FileText,     text: "New directive posted by National", time: "8h ago",  color: "text-info bg-info/10" },
    { icon: ShieldAlert,  text: "2 photos awaiting your review",    time: "1d ago",  color: "text-warning bg-warning/10" },
    { icon: Users,        text: "Okot Michael appointed Northern",  time: "3d ago",  color: "text-accent bg-brand-yellow/20" },
  ];

  return (
    <div className="animate-page-in">
      <PageHeader
        title="Command Center"
        description={`Welcome back, ${firstName}. Here is the national overview.`}
        actions={
          <Button variant="danger" onClick={() => navigate("/corruption/report")} className="btn-press">
            <ShieldAlert className="w-4 h-4" /> Report Corruption
          </Button>
        }
      />

      {/* Alert bar */}
      <button
        onClick={() => navigate("/admin")}
        className="w-full mb-6 flex items-center gap-3 p-3 rounded-card bg-error/5 border border-error/30 hover:bg-error/10 transition-colors text-left"
      >
        <div className="p-2 rounded-full bg-error/10 shrink-0">
          <ShieldAlert className="w-4 h-4 text-error" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-text">18 pending reports need review</p>
          <p className="text-xs text-muted">Tap to open the review queue</p>
        </div>
        <ChevronRight className="w-4 h-4 text-error shrink-0" />
      </button>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s, i) => (
          <Card key={s.label} className={`animate-stagger-${i + 1}`}>
            <CardBody>
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-control ${toneBg[s.tone]}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <Badge tone={s.tone}>{s.trend}</Badge>
              </div>
              <p className="text-[11px] uppercase tracking-wider text-subtle font-bold mb-1">{s.label}</p>
              <p className="text-3xl font-extrabold text-text tabular-nums leading-none">{s.value}</p>
              <div className="mt-3 h-1 bg-surface-alt rounded-full overflow-hidden">
                <div className={`h-full ${s.bar} rounded-full`} style={{ width: s.label === "Pending Reports" ? "18%" : "78%" }} />
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Membership + Quick Actions */}
        <div className="space-y-6">
          <button
            onClick={() => navigate("/my-card")}
            className="w-full text-left bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] rounded-card p-5 relative overflow-hidden group border-2 border-brand-yellow/40 hover:border-brand-yellow transition-all duration-300 shadow-lg"
          >
            <div className="absolute -right-6 -top-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <Shield className="w-40 h-40 text-brand-yellow" />
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-brand-yellow flex items-center justify-center">
                    <Shield className="w-3.5 h-3.5 text-black" />
                  </div>
                  <span className="text-brand-yellow font-black text-xs tracking-widest">PLU</span>
                </div>
                <Badge tone="success">Verified</Badge>
              </div>
              <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Member Name</p>
              <p className="text-white font-extrabold text-lg mb-4">{userName}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">PC Number</p>
                  <p className="text-brand-yellow font-mono font-bold text-base">{pcNumber}</p>
                </div>
                <div className="flex items-center gap-1 text-brand-yellow text-xs font-bold group-hover:gap-2 transition-all">
                  View <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </button>

          <Card>
            <CardBody>
              <h3 className="text-sm font-bold text-text mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-accent" /> Quick Actions
              </h3>
              <div className="space-y-1">
                {quickActions.map(a => (
                  <button key={a.path + a.label} onClick={() => navigate(a.path)}
                    className="w-full flex items-center justify-between p-3 rounded-control hover:bg-surface-alt transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded bg-surface-alt group-hover:bg-brand-yellow/20 transition-colors">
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

        {/* Activity */}
        <Card className="lg:col-span-2">
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-text flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" /> Recent Activity
              </h3>
            </div>
            <div className="space-y-1">
              {activity.map((a, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-control hover:bg-surface-alt transition-colors">
                  <div className={`p-2 rounded-full shrink-0 ${a.color}`}>
                    <a.icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text">{a.text}</p>
                    <p className="text-xs text-subtle mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Broadcasts */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold text-text">National Broadcasts</h2>
          <button className="text-sm text-accent font-bold hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="border-l-4 border-l-brand-yellow cursor-pointer group">
            <CardBody>
              <div className="flex justify-between items-start mb-2">
                <Badge tone="accent">Directive</Badge>
                <span className="text-xs text-subtle">Today, 08:00</span>
              </div>
              <h3 className="text-base font-extrabold text-text mb-2 group-hover:text-accent transition-colors">National Membership Drive Phase 2</h3>
              <p className="text-muted text-sm leading-relaxed mb-3">All Regional Coordinators must submit weekly registration numbers.</p>
              <div className="flex items-center gap-1 text-sm text-accent font-bold">
                Read Directive <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardBody>
          </Card>
          <Card className="border-l-4 border-l-error cursor-pointer group">
            <CardBody>
              <div className="flex justify-between items-start mb-2">
                <Badge tone="error">Security Alert</Badge>
                <span className="text-xs text-subtle">Yesterday</span>
              </div>
              <h3 className="text-base font-extrabold text-text mb-2 group-hover:text-error transition-colors">Election Integrity Measures</h3>
              <p className="text-muted text-sm leading-relaxed mb-3">New task force deployed to Eastern region for monitoring.</p>
              <div className="flex items-center gap-1 text-sm text-error font-bold">
                Reporting Tool <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Events + Rewards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="cursor-pointer group" onClick={() => navigate("/events")}>
          <CardBody>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-control bg-warning/10 shrink-0">
                <Calendar className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-text text-[15px]">Upcoming Events</p>
                <p className="text-xs text-muted mt-0.5">3 this week</p>
              </div>
              <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent transition-all shrink-0" />
            </div>
          </CardBody>
        </Card>
        <Card className="cursor-pointer group">
          <CardBody>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-control bg-brand-yellow/20 shrink-0">
                <Award className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-text text-[15px]">Your Rewards</p>
                <p className="text-xs text-muted mt-0.5">2,500 Points</p>
              </div>
              <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent transition-all shrink-0" />
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
