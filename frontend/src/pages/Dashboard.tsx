import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  Users, Calendar, Award, TrendingUp, ArrowRight, Activity, FileText, Sparkles
} from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth() as any;
  const userName = user?.name || "PLU Administrator";
  const firstName = userName.split(" ")[0];
  const pcNumber = user?.pcNumber || "PC-100019";

  const stats = [
    {
      label: "Total Cadres", value: "124,592", trend: "+12.5%",
      icon: Users, grad: "var(--plu-grad-sky)",
      iconBg: "bg-[#E8F0FE]", iconColor: "text-[#1F4FD8]",
      accent: "text-[#1F4FD8]"
    },
    {
      label: "Active Regions", value: "42 / 45", trend: "93%",
      icon: MapPin, grad: "var(--plu-grad-mint)",
      iconBg: "bg-[#E8F5E8]", iconColor: "text-[#008A05]",
      accent: "text-[#008A05]"
    },
    {
      label: "Pending Reports", value: "18", trend: "Urgent",
      icon: ShieldAlert, grad: "var(--plu-grad-amber)",
      iconBg: "bg-[#FFF4E6]", iconColor: "text-[#C13515]",
      accent: "text-[#C13515]"
    },
    {
      label: "Verified Members", value: "98,201", trend: "+8.2%",
      icon: CheckCircle2, grad: "var(--plu-grad-rose)",
      iconBg: "bg-[#FFE8ED]", iconColor: "text-[#FF385C]",
      accent: "text-[#FF385C]"
    },
  ];

  const quickActions = [
    { label: "Verify a Member",         desc: "Check PC or PO number",   path: "/verify",   icon: Shield, grad: "var(--plu-grad-coral)" },
    { label: "Browse Officers",         desc: "See the full directory",  path: "/officers", icon: Users,  grad: "var(--plu-grad-sky)" },
    { label: "View my membership card", desc: "Show, share or download", path: "/my-card",  icon: Award,  grad: "var(--plu-grad-amber)" },
  ];

  const activity = [
    { icon: CheckCircle2, text: "You verified 3 members today",      time: "2 hours ago",  bg: "bg-[#E8F5E8]", fg: "text-[#008A05]" },
    { icon: FileText,     text: "New directive from National Office", time: "8 hours ago",  bg: "bg-[#E8F0FE]", fg: "text-[#1F4FD8]" },
    { icon: ShieldAlert,  text: "2 photos awaiting your review",     time: "1 day ago",    bg: "bg-[#FFF4E6]", fg: "text-[#C13515]" },
    { icon: Users,        text: "Okot Michael appointed Northern",   time: "3 days ago",   bg: "bg-[#FFE8ED]", fg: "text-[#FF385C]" },
  ];

  return (
    <div className="animate-page-in">

      {/* ====== HERO HEADER with coral gradient ====== */}
      <div className="relative mb-10 rounded-2xl overflow-hidden">
        <div
          className="absolute inset-0 shimmer-bg"
          style={{
            background: "linear-gradient(120deg, #FF385C 0%, #E31C5F 25%, #FF8A5C 50%, #FFD93D 75%, #FF385C 100%)",
            backgroundSize: "300% 300%"
          }}
        />
        <div className="relative px-6 sm:px-10 py-10 sm:py-14 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5" />
            <span className="text-[13px] font-semibold uppercase tracking-widest opacity-90">Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-sm">
            Welcome back, {firstName}
          </h1>
          <p className="text-[15px] sm:text-base text-white/90 mb-6 max-w-xl leading-relaxed">
            Here's your national overview for today. Your movement, at a glance.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/corruption/report")}
              className="bg-white text-[#FF385C] font-bold px-6 py-3 rounded-xl hover:bg-white/90 active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" /> Report Corruption
            </button>
            <button
              onClick={() => navigate("/verify")}
              className="bg-white/15 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/25 active:scale-95 transition-all border border-white/30 flex items-center gap-2"
            >
              <Shield className="w-4 h-4" /> Verify Member
            </button>
          </div>
        </div>
      </div>

      {/* ====== ALERT BANNER ====== */}
      <button
        onClick={() => navigate("/admin")}
        className="w-full mb-8 flex items-center gap-4 p-4 rounded-2xl border-2 border-[#FFC875] hover:border-[#FF385C] hover:shadow-lg transition-all text-left group bg-gradient-to-r from-[#FFF8EC] to-[#FFEFDC] dark:from-[#2D2010] dark:to-[#3D2A15]"
      >
        <div className="relative shrink-0">
          <div className="w-11 h-11 rounded-full bg-[#FFE8C4] flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-[#C13515]" />
          </div>
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#FF385C] animate-pulse-dot border-2 border-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-text">18 pending reports need review</p>
          <p className="text-[13px] text-muted mt-0.5">Tap to open the queue — urgent attention needed</p>
        </div>
        <ChevronRight className="w-5 h-5 text-[#C13515] group-hover:translate-x-1 transition-all shrink-0" />
      </button>

      {/* ====== STATS — colorful gradient cards ====== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`animate-stagger-${i + 1} relative overflow-hidden rounded-2xl p-5 border border-black/5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300`}
            style={{ background: s.grad }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-full ${s.iconBg} flex items-center justify-center shadow-sm animate-float`} style={{ animationDelay: `${i * 200}ms` }}>
                <s.icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <span className={`text-[11px] font-bold px-2 py-1 rounded-full bg-white/60 text-[#222222]`}>
                {s.trend}
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-wider text-[#5A5A5A] dark:text-[#B0B0B0] font-bold mb-1">{s.label}</p>
            <p className="text-[28px] sm:text-[30px] font-black text-text leading-none tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* ====== MAIN GRID ====== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

        {/* Membership card */}
        <div className="lg:col-span-1">
          <button
            onClick={() => navigate("/my-card")}
            className="w-full text-left rounded-2xl overflow-hidden p-6 relative group shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            style={{ background: "var(--plu-grad-membership)" }}
          >
            <div className="absolute -right-8 -top-8 opacity-20 group-hover:opacity-30 transition-opacity">
              <Shield className="w-40 h-40 text-white" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#2D1B69]" />
                </div>
                <span className="text-white font-bold text-xs tracking-widest">PLU MEMBER</span>
              </div>

              <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">Member Name</p>
              <p className="text-white font-bold text-lg mb-5 truncate">{userName}</p>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">PC Number</p>
                  <p className="text-white font-mono font-semibold text-base">{pcNumber}</p>
                </div>
                <div className="flex items-center gap-1 text-white/90 text-[13px] font-semibold group-hover:gap-2 group-hover:text-white transition-all">
                  View <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                <span className="text-white/90 text-xs font-semibold">Verified Member</span>
              </div>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#1F1F1F] border border-[#DDDDDD] dark:border-[#3A3A3A] rounded-2xl p-6 h-full">
            <h3 className="text-[17px] font-bold text-text mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF385C]" /> Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions.map(a => (
                <button
                  key={a.path}
                  onClick={() => navigate(a.path)}
                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#2A2A2A] transition-all group text-left hover:translate-x-1"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform"
                    style={{ background: a.grad }}
                  >
                    <a.icon className="w-5 h-5 text-[#222222]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-text">{a.label}</p>
                    <p className="text-[13px] text-muted mt-0.5 truncate">{a.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted group-hover:text-[#FF385C] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ====== BROADCASTS ====== */}
      <div className="mb-10">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-2xl font-bold text-text flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#FF385C]" /> National Broadcasts
          </h2>
          <button className="text-[15px] font-semibold text-[#FF385C] hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <button
            onClick={() => navigate("/admin")}
            className="text-left bg-white dark:bg-[#1F1F1F] border border-[#DDDDDD] dark:border-[#3A3A3A] rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#FF385C] hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-2 shimmer-bg" style={{ background: "linear-gradient(90deg, #FF385C, #FF8A5C, #FFD93D, #FF385C)", backgroundSize: "200% 100%" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFE8ED] text-[#FF385C]">Directive</span>
                <span className="text-[12px] text-muted">Today, 08:00 AM</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#FF385C] transition-colors leading-snug">
                National Membership Drive Phase 2
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                All Regional Coordinators must submit weekly registration numbers by Friday 5 PM.
              </p>
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#FF385C]">
                Read directive <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>

          <button
            onClick={() => navigate("/corruption/report")}
            className="text-left bg-white dark:bg-[#1F1F1F] border border-[#DDDDDD] dark:border-[#3A3A3A] rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#C13515] hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-2 shimmer-bg" style={{ background: "linear-gradient(90deg, #C13515, #FF8A5C, #FFD93D, #C13515)", backgroundSize: "200% 100%" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFF4E6] text-[#C13515]">Security Alert</span>
                <span className="text-[12px] text-muted">Yesterday</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#C13515] transition-colors leading-snug">
                Update on Election Integrity Measures
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                New task force deployed to Eastern region. Members are urged to use the anonymous reporting tool.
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
        <div className="bg-white dark:bg-[#1F1F1F] border border-[#DDDDDD] dark:border-[#3A3A3A] rounded-2xl divide-y divide-[#EBEBEB] dark:divide-[#2A2A2A] overflow-hidden">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#F7F7F7] dark:hover:bg-[#2A2A2A] transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${a.bg}`}>
                <a.icon className={`w-4 h-4 ${a.fg}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-medium text-text truncate">{a.text}</p>
                <p className="text-[13px] text-muted mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ====== BOTTOM SHORTCUTS — colorful ====== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <button
          onClick={() => navigate("/events")}
          className="text-left group relative overflow-hidden rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          style={{ background: "var(--plu-grad-amber)" }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
              <Calendar className="w-5 h-5 text-[#C13515]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-text">Upcoming Events</p>
              <p className="text-[13px] text-muted mt-0.5">3 this week</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#C13515] group-hover:translate-x-1 transition-all shrink-0" />
          </div>
        </button>

        <button
          onClick={() => navigate("/officers")}
          className="text-left group relative overflow-hidden rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          style={{ background: "var(--plu-grad-sky)" }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
              <Users className="w-5 h-5 text-[#1F4FD8]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-text">Officers Directory</p>
              <p className="text-[13px] text-muted mt-0.5">National & regional leadership</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#1F4FD8] group-hover:translate-x-1 transition-all shrink-0" />
          </div>
        </button>
      </div>
    </div>
  );
}
