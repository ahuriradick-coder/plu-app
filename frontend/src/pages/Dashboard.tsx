import { useNavigate } from "react-router-dom";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2,
  ChevronRight, FileText, Users, Calendar, Award
} from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Cadres",     value: "124,592", icon: Users,        tone: "info"    as const, trend: "+12.5%" },
    { label: "Active Regions",   value: "42 / 45", icon: MapPin,       tone: "accent"  as const, trend: "93%" },
    { label: "Pending Reports",  value: "18",      icon: ShieldAlert,  tone: "error"   as const, trend: "Action needed" },
    { label: "Verified Members", value: "98,201",  icon: CheckCircle2, tone: "success" as const, trend: "+8.2%" },
  ];

  const toneBg: Record<string, string> = {
    info:    "bg-info/10 text-info",
    accent:  "bg-accent/10 text-accent",
    error:   "bg-error/10 text-error",
    success: "bg-success/10 text-success",
  };

  const quickActions = [
    { label: "Verify a Member",          path: "/verify" },
    { label: "Bulk Import Cadres",       path: "/admin/bulk-import" },
    { label: "View National Analytics",  path: "/admin/analytics" },
  ];

  return (
    <>
      <PageHeader
        title="Command Center"
        description="Welcome back, Administrator. Here is the national overview."
        actions={
          <Button variant="danger" onClick={() => navigate("/report")}>
            <ShieldAlert className="w-4 h-4" /> Report Corruption
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map(s => (
          <Card key={s.label}>
            <CardBody>
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-control ${toneBg[s.tone]}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <Badge tone={s.tone}>{s.trend}</Badge>
              </div>
              <p className="text-sm text-muted font-medium">{s.label}</p>
              <p className="text-2xl md:text-3xl font-extrabold text-text mt-1">{s.value}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">

        <div className="space-y-6">
          <Card
            className="cursor-pointer hover:border-accent transition-colors relative overflow-hidden bg-gradient-to-br from-surface to-surface-alt"
            onClick={() => navigate("/my-card")}
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <Shield className="w-32 h-32 text-accent" />
            </div>
            <CardBody>
              <p className="text-accent font-bold text-xs tracking-wider uppercase mb-1">
                Patriotic League of Uganda
              </p>
              <p className="text-text font-extrabold text-xl mb-6">Membership Card</p>

              <div className="space-y-4 relative z-10">
                <div>
                  <p className="text-[10px] text-subtle uppercase font-bold tracking-wider">Name</p>
                  <p className="font-bold text-text">PLU System Administrator</p>
                </div>
                <div className="flex justify-between">
                  <div>
                    <p className="text-[10px] text-subtle uppercase font-bold tracking-wider">PC Number</p>
                    <p className="font-mono text-accent font-bold">PC-100019</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-subtle uppercase font-bold tracking-wider">Status</p>
                    <Badge tone="success">Verified</Badge>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-bold text-text flex items-center gap-2">
                <FileText className="w-5 h-5 text-info" /> Quick Actions
              </h3>
            </CardHeader>
            <CardBody className="space-y-2">
              {quickActions.map(a => (
                <button
                  key={a.path}
                  onClick={() => navigate(a.path)}
                  className="w-full flex items-center justify-between p-3 rounded-control bg-surface-alt border border-border hover:border-accent hover:bg-bg transition-colors group"
                >
                  <span className="text-sm font-bold text-muted group-hover:text-text">{a.label}</span>
                  <ChevronRight className="w-4 h-4 text-subtle group-hover:text-accent" />
                </button>
              ))}
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text">National Broadcasts</h2>
            <button className="text-sm text-accent font-bold hover:underline">View All</button>
          </div>

          <div className="space-y-4">
            <Card className="border-l-4 border-l-accent cursor-pointer hover:bg-surface-alt transition-colors">
              <CardBody>
                <div className="flex justify-between items-start mb-3">
                  <Badge tone="accent">Directive</Badge>
                  <span className="text-sm text-subtle">Today, 08:00 AM</span>
                </div>
                <h3 className="text-xl font-bold text-text mb-2">National Membership Drive Phase 2</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  All Regional Coordinators must submit their weekly registration numbers by Friday 5 PM.
                  The new digital verification system is now mandatory for all new cadres.
                </p>
                <div className="flex items-center gap-2 text-sm text-accent font-bold">
                  Read Full Directive <ChevronRight className="w-4 h-4" />
                </div>
              </CardBody>
            </Card>

            <Card className="border-l-4 border-l-error cursor-pointer hover:bg-surface-alt transition-colors">
              <CardBody>
                <div className="flex justify-between items-start mb-3">
                  <Badge tone="error">Security Alert</Badge>
                  <span className="text-sm text-subtle">Yesterday</span>
                </div>
                <h3 className="text-xl font-bold text-text mb-2">Update on Election Integrity Measures</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  A new task force has been deployed to the Eastern region to monitor electoral malpractice.
                  Members are urged to use the anonymous reporting tool.
                </p>
                <div className="flex items-center gap-2 text-sm text-error font-bold">
                  Go to Reporting Tool <ChevronRight className="w-4 h-4" />
                </div>
              </CardBody>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Card className="cursor-pointer hover:border-accent transition-colors" onClick={() => navigate("/events")}>
              <CardBody className="flex items-center gap-4">
                <div className="p-3 bg-warning/10 rounded-control">
                  <Calendar className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <p className="font-bold text-text">Upcoming Events</p>
                  <p className="text-xs text-muted">3 this week</p>
                </div>
              </CardBody>
            </Card>

            <Card className="cursor-pointer hover:border-accent transition-colors" onClick={() => navigate("/rewards")}>
              <CardBody className="flex items-center gap-4">
                <div className="p-3 bg-success/10 rounded-control">
                  <Award className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="font-bold text-text">Your Rewards</p>
                  <p className="text-xs text-muted">2,500 Points</p>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>

      </div>
    </>
  );
}
