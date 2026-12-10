import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  Users, Calendar, Award, TrendingUp, ArrowRight, Activity, FileText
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
    { label: "Total Cadres",     value: "124,592", trend: "+12.5%",  icon: Users,        tone: "info"    as const },
    { label: "Active Regions",   value: "42 / 45", trend: "93%",     icon: MapPin,       tone: "success" as const },
    { label: "Pending Reports",  value: "18",      trend: "Urgent",  icon: ShieldAlert,  tone: "warning" as const },
    { label: "Verified Members", value: "98,201",  trend: "+8.2%",   icon: CheckCircle2, tone: "accent"  as const },
  ];

  const toneClasses: Record<string, { iconBg: string; iconColor: string }> = {
    info:    { iconBg: "bg-[#E8F0FE]", iconColor: "text-[#1F4FD8]" },
    success: { iconBg: "bg-[#E8F5E8]", iconColor: "text-[#008A05]" },
    warning: { iconBg: "bg-[#FFF4E6]", iconColor: "text-[#C13515]" },
    accent:  { iconBg: "bg-[#FFE8ED]", iconColor: "text-[#FF385C]" },
  };

  const quickActions = [
    { label: "Verify a Member",         desc: "Check PC or PO number",        path: "/verify",   icon: Shield },
    { label: "Browse Officers",         desc: "See the full directory",       path: "/officers", icon: Users },
    { label: "View my membership card", desc: "Show, share or download",      path: "/my-card",  icon: Award },
  ];

  const activity = [
    { icon: CheckCircle2, text: "You verified 3 members today",     time: "2 hours ago",  color: "text-[#008A05] bg-[#E8F5E8]" },
    { icon: FileText,     text: "New directive from National Office", time: "8 hours ago", color: "text-[#1F4FD8] bg-[#E8F0FE]" },
    { icon: ShieldAlert,  text: "2 photos awaiting your review",    time: "1 day ago",    color: "text-[#C13515] bg-[#FFF4E6]" },
    { icon: Users,        text: "Okot Michael appointed Northern",  time: "3 days ago",   color: "text-[#FF385C] bg-[#FFE8ED]" },
  ];

  return (
    <div className="animate-page-in">

      {/* ====== WELCOME HEADER ====== */}
      <div className="mb-10">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-text mb-2 tracking-tight">
              Welcome back, {firstName}
            </h1>
            <p className="text-[15px] text-muted leading-relaxed">
              Here is your national overview for today.
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => navigate("/corruption/report")}
            className="h-12 px-6 rounded-lg shadow-sm hover:shadow-md"
          >
            <ShieldAlert className="w-4 h-4" /> Report Corruption
          </Button>
        </div>
      </div>

      {/* ====== ALERT BANNER (Airbnb-style) ====== */}
      <button
        onClick={() => navigate("/admin")}
        className="w-full mb-8 flex items-center gap-4 p-4 rounded-xl border border-[#DDDDDD] bg-white hover:border-[#FF385C] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-all text-left group"
      >
        <div className="w-11 h-11 rounded-full bg-[#FFF4E6] flex items-center justify-center shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#C13515]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-semibold text-text">18 pending reports need review</p>
          <p className="text-[13px] text-muted mt-0.5">Tap to open the queue</p>
        </div>
        <ChevronRight className="w-5 h-5 text-muted group-hover:text-[#FF385C] group-hover:translate-x-0.5 transition-all shrink-0" />
      </button>

      {/* ====== STATS — Airbnb card grid ====== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
        {stats.map((s, i) => {
          const t = toneClasses[s.tone];
          return (
            <div key={s.label} className={`animate-stagger-${i + 1} bg-white border border-[#DDDDDD] rounded-xl p-5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200`}>
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-full ${t.iconBg} flex items-center justify-center`}>
                  <s.icon className={`w-5 h-5 ${t.iconColor}`} />
                </div>
                <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-[#F7F7F7] text-muted">{s.trend}</span>
              </div>
              <p className="text-[12px] uppercase tracking-wider text-muted font-medium mb-1">{s.label}</p>
              <p className="text-[26px] sm:text-[28px] font-bold text-text leading-none tabular-nums">{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* ====== MAIN GRID ====== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

        {/* ---- LEFT: Membership Card ---- */}
        <div className="lg:col-span-1">
          <button
            onClick={() => navigate("/my-card")}
            className="w-full text-left rounded-2xl overflow-hidden bg-gradient-to-br from-[#222222] via-[#2D2D2D] to-[#222222] p-6 relative group shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <div className="absolute -right-8 -top-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield className="w-40 h-40 text-white" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#222222]" />
                </div>
                <span className="text-white font-bold text-xs tracking-widest">PLU MEMBER</span>
              </div>

              <p className="text-[11px] text-white/50 uppercase tracking-wider mb-1">Member Name</p>
              <p className="text-white font-bold text-lg mb-5 truncate">{userName}</p>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-white/50 uppercase tracking-wider mb-1">PC Number</p>
                  <p className="text-white font-mono font-semibold text-base">{pcNumber}</p>
                </div>
                <div className="flex items-center gap-1 text-white/80 text-[13px] font-medium group-hover:gap-2 group-hover:text-white transition-all">
                  View <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                <span className="text-white/80 text-xs font-medium">Verified Member</span>
              </div>
            </div>
          </button>
        </div>

        {/* ---- RIGHT: Quick Actions ---- */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-[#DDDDDD] rounded-xl p-6 h-full">
            <h3 className="text-[17px] font-semibold text-text mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map(a => (
                <button
                  key={a.path}
                  onClick={() => navigate(a.path)}
                  className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-[#F7F7F7] transition-colors group text-left"
                >
                  <div className="w-11 h-11 rounded-full bg-[#FFE8ED] flex items-center justify-center shrink-0">
                    <a.icon className="w-5 h-5 text-[#FF385C]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-text">{a.label}</p>
                    <p className="text-[13px] text-muted mt-0.5 truncate">{a.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted group-hover:text-text group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ====== BROADCASTS ====== */}
      <div className="mb-10">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-2xl font-bold text-text">National Broadcasts</h2>
          <button className="text-[15px] font-semibold text-[#FF385C] hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Directive */}
          <button
            onClick={() => navigate("/admin")}
            className="text-left bg-white border border-[#DDDDDD] rounded-xl overflow-hidden hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#FF385C] transition-all duration-200 group"
          >
            <div className="h-2 bg-gradient-to-r from-[#FF385C] to-[#E31C5F]" />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFE8ED] text-[#FF385C]">Directive</span>
                <span className="text-[12px] text-muted">Today, 08:00 AM</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#FF385C] transition-colors leading-snug">
                National Membership Drive Phase 2
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                All Regional Coordinators must submit weekly registration numbers by Friday 5 PM. The new digital verification system is now mandatory.
              </p>
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#FF385C]">
                Read directive <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>

          {/* Security Alert */}
          <button
            onClick={() => navigate("/corruption/report")}
            className="text-left bg-white border border-[#DDDDDD] rounded-xl overflow-hidden hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#FF385C] transition-all duration-200 group"
          >
            <div className="h-2 bg-gradient-to-r from-[#C13515] to-[#E85A2E]" />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFF4E6] text-[#C13515]">Security Alert</span>
                <span className="text-[12px] text-muted">Yesterday</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#FF385C] transition-colors leading-snug">
                Update on Election Integrity Measures
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                A new task force has been deployed to the Eastern region. Members are urged to use the anonymous reporting tool.
              </p>
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#C13515]">
                Reporting tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* ====== ACTIVITY ====== */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text mb-5 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#FF385C]" /> Recent Activity
        </h2>
        <div className="bg-white border border-[#DDDDDD] rounded-xl divide-y divide-[#EBEBEB]">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#F7F7F7] transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${a.color}`}>
                <a.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-medium text-text truncate">{a.text}</p>
                <p className="text-[13px] text-muted mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ====== BOTTOM SHORTCUTS ====== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <button
          onClick={() => navigate("/events")}
          className="text-left group bg-white border border-[#DDDDDD] rounded-xl p-6 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#FF385C] transition-all duration-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFE8ED] flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-[#FF385C]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-text">Upcoming Events</p>
              <p className="text-[13px] text-muted mt-0.5">3 this week</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted group-hover:text-[#FF385C] group-hover:translate-x-0.5 transition-all shrink-0" />
          </div>
        </button>

        <button
          onClick={() => navigate("/officers")}
          className="text-left group bg-white border border-[#DDDDDD] rounded-xl p-6 hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:border-[#FF385C] transition-all duration-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFE8ED] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#FF385C]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold text-text">Officers Directory</p>
              <p className="text-[13px] text-muted mt-0.5">National & regional leadership</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted group-hover:text-[#FF385C] group-hover:translate-x-0.5 transition-all shrink-0" />
          </div>
        </button>
      </div>
    </div>
  );
}
