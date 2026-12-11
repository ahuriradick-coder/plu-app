import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { Card, CardBody } from "../components/ui/Card";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  Users, Calendar, Award, TrendingUp, ArrowRight, Activity, FileText, Sparkles
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth() as any;
  const userName = user?.name || "PLU Administrator";
  const firstName = userName.split(" ")[0];
  const pcNumber = user?.pcNumber || "PC-100019";

  
  const pluCoreValues = [
    { title: "Patriotism", desc: "Love, loyalty and commitment to Uganda above personal interests." },
    { title: "National Unity", desc: "Harmony across tribes, religions, regions and political backgrounds." },
    { title: "Discipline", desc: "Responsible, ethical and accountable leadership and citizenship." },
    { title: "Service to the Nation", desc: "Putting the interests of the people first through civic engagement." },
    { title: "Integrity & Accountability", desc: "Fighting corruption and promoting transparency." },
    { title: "Socioeconomic Transformation", desc: "Creating jobs, improving livelihoods and driving development." },
    { title: "Youth Empowerment", desc: "Equipping young people with leadership skills and opportunities." },
    { title: "Sovereignty & Self-Reliance", desc: "Building a strong, resilient and independent economy." },
    { title: "Constitutionalism & Rule of Law", desc: "Respecting the Constitution and promoting justice." },
    { title: "Community Mobilisation", desc: "Organising citizens for grassroots transformation." },
  ];
  const stats = [
    {
      label: "Total Cadres", value: "124,592", trend: "+12.5%",
      icon: Users,
      grad: "var(--plu-grad-yellow-soft)",
      iconBg: "bg-[#FFC800]", iconColor: "text-[#1A1A1A]",
    },
    {
      label: "Active Regions", value: "42 / 45", trend: "93%",
      icon: MapPin,
      grad: "var(--plu-grad-yellow-soft)",
      iconBg: "bg-[#FFC800]", iconColor: "text-[#1A1A1A]",
    },
    {
      label: "Pending Reports", value: "18", trend: "Urgent",
      icon: ShieldAlert,
      grad: "var(--plu-grad-red-soft)",
      iconBg: "bg-[#FF0033]", iconColor: "text-white",
    },
    {
      label: "Verified Members", value: "98,201", trend: "+8.2%",
      icon: CheckCircle2,
      grad: "var(--plu-grad-yellow-soft)",
      iconBg: "bg-[#FFC800]", iconColor: "text-[#1A1A1A]",
    },
  ];

  const quickActions = [
    { label: "Verify a Member",         desc: "Check PC or PO number",   path: "/verify",   icon: Shield },
    { label: "Browse Officers",         desc: "See the full directory",  path: "/officers", icon: Users },
    { label: "View my membership card", desc: "Show, share or download", path: "/my-card",  icon: Award },
  ];

  const activity = [
    { icon: CheckCircle2, text: "You verified 3 members today",      time: "2 hours ago",  bg: "bg-[#E8F5E8]", fg: "text-[#008A05]" },
    { icon: FileText,     text: "New directive from National Office", time: "8 hours ago",  bg: "bg-[#FFF6CC]", fg: "text-[#7A5F00]" },
    { icon: ShieldAlert,  text: "2 photos awaiting your review",     time: "1 day ago",    bg: "bg-[#FFE5EB]", fg: "text-[#FF0033]" },
    { icon: Users,        text: "Okot Michael appointed Northern",   time: "3 days ago",   bg: "bg-[#FFF6CC]", fg: "text-[#7A5F00]" },
  ];

  return (
    <div className="animate-page-in">

      {/* ====== HERO HEADER — yellow-to-red gradient ====== */}
      <div className="relative mb-10 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 shimmer-bg" style={{ background: "var(--plu-grad-hero)", backgroundSize: "300% 300%" }} />
        <div className="relative px-6 sm:px-10 py-10 sm:py-14 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5" />
            <span className="text-[13px] font-semibold uppercase tracking-widest opacity-90">Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-sm">
            Welcome back, {firstName}
          </h1>
          <p className="text-[15px] sm:text-base text-white/95 mb-6 max-w-xl leading-relaxed">
            Here's your national overview for today. Your movement, at a glance.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/corruption/report")}
              className="bg-[#FF0033] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#E6002E] active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" /> Report Corruption
            </button>
            <button
              onClick={() => navigate("/verify")}
              className="bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/30 active:scale-95 transition-all border border-white/40 flex items-center gap-2"
            >
              <Shield className="w-4 h-4" /> Verify Member
            </button>
          </div>
        </div>
      </div>

      {/* ====== ALERT BANNER — red ====== */}
      <button
        onClick={() => navigate("/admin")}
        className="w-full mb-8 flex items-center gap-4 p-4 rounded-2xl border-2 border-[#FF0033]/30 hover:border-[#FF0033] hover:shadow-lg transition-all text-left group bg-gradient-to-r from-[#FFE5EB] to-[#FFF6CC] dark:from-[#3D0F1A] dark:to-[#3D3600]"
      >
        <div className="relative shrink-0">
          <div className="w-11 h-11 rounded-full bg-[#FF0033] flex items-center justify-center shadow-md">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#FFC800] animate-pulse-dot border-2 border-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-text">18 pending reports need review</p>
          <p className="text-[13px] text-muted mt-0.5">Tap to open the queue — urgent attention needed</p>
        </div>
        <ChevronRight className="w-5 h-5 text-[#FF0033] group-hover:translate-x-1 transition-all shrink-0" />
      </button>

      {/* ====== STATS — yellow tint + red for urgent ====== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="animate-stagger-{i} relative overflow-hidden rounded-2xl p-5 border border-[#E8E1D2] hover:shadow-[0_8px_24px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300"
            style={{ background: s.grad }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-11 h-11 rounded-full ${s.iconBg} flex items-center justify-center shadow-md animate-float`} style={{ animationDelay: `${i * 200}ms` }}>
                <s.icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-white/80 text-[#1A1A1A]">
                {s.trend}
              </span>
            </div>
            <p className="text-[11px] uppercase tracking-wider text-[#6B6560] font-bold mb-1">{s.label}</p>
            <p className="text-[28px] sm:text-[30px] font-black text-text leading-none tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* ====== MAIN GRID ====== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

        {/* Membership card — yellow accent */}
        <div className="lg:col-span-1">
          <button
            onClick={() => navigate("/my-card")}
            className="w-full text-left rounded-2xl overflow-hidden p-6 relative group shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            style={{ background: "var(--plu-grad-membership)" }}
          >
            <div className="absolute -right-8 -top-8 opacity-20 group-hover:opacity-30 transition-opacity">
              <Shield className="w-40 h-40 text-[#FFC800]" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-7 h-7 rounded-md bg-[#FFC800] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#1A1A1A]" />
                </div>
                <span className="text-[#FFC800] font-bold text-xs tracking-widest">PLU MEMBER</span>
              </div>

              <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">Member Name</p>
              <p className="text-white font-bold text-lg mb-5 truncate">{userName}</p>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">PC Number</p>
                  <p className="text-[#FFC800] font-mono font-semibold text-base">{pcNumber}</p>
                </div>
                <div className="flex items-center gap-1 text-[#FFC800] text-[13px] font-semibold group-hover:gap-2 transition-all">
                  View <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFC800]" />
                <span className="text-white/90 text-xs font-semibold">Verified Member</span>
              </div>
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-[#E8E1D2] rounded-2xl p-6 h-full shadow-sm">
            <h3 className="text-[17px] font-bold text-text mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FFC800]" /> Quick Actions
            </h3>
            <div className="space-y-2">
              {quickActions.map(a => (
                <button
                  key={a.path}
                  onClick={() => navigate(a.path)}
                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-[#FFF6CC] transition-all group text-left hover:translate-x-1"
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform" style={{ background: "var(--plu-grad-yellow-rich)" }}>
                    <a.icon className="w-5 h-5 text-[#1A1A1A]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-semibold text-text">{a.label}</p>
                    <p className="text-[13px] text-muted mt-0.5 truncate">{a.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted group-hover:text-[#FF0033] group-hover:translate-x-0.5 transition-all shrink-0" />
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
            <TrendingUp className="w-5 h-5 text-[#FF0033]" /> National Broadcasts
          </h2>
          <button className="text-[15px] font-semibold text-[#FF0033] hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Directive — yellow */}
          <button
            onClick={() => navigate("/admin")}
            className="text-left bg-white border border-[#E8E1D2] rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#FFC800] hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-2 shimmer-bg" style={{ background: "linear-gradient(90deg, #FFC800, #FFD933, #FF8A00, #FFC800)", backgroundSize: "200% 100%" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFF6CC] text-[#7A5F00]">Directive</span>
                <span className="text-[12px] text-muted">Today, 08:00 AM</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#FF8A00] transition-colors leading-snug">
                National Membership Drive Phase 2
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                All Regional Coordinators must submit weekly registration numbers by Friday 5 PM.
              </p>
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#7A5F00]">
                Read directive <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>

          {/* Security Alert — red */}
          <button
            onClick={() => navigate("/corruption/report")}
            className="text-left bg-white border border-[#E8E1D2] rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#FF0033] hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-2 shimmer-bg" style={{ background: "linear-gradient(90deg, #FF0033, #FF385C, #FFC800, #FF0033)", backgroundSize: "200% 100%" }} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFE5EB] text-[#FF0033]">Security Alert</span>
                <span className="text-[12px] text-muted">Yesterday</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-[#FF0033] transition-colors leading-snug">
                Update on Election Integrity Measures
              </h3>
              <p className="text-[14px] text-muted leading-relaxed mb-4 line-clamp-2">
                New task force deployed to Eastern region. Members are urged to use the anonymous reporting tool.
              </p>
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#FF0033]">
                Reporting tool <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* ====== ACTIVITY ====== */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-text mb-5 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#FF0033]" /> Recent Activity
        </h2>
        <div className="bg-white border border-[#E8E1D2] rounded-2xl divide-y divide-[#F0EBE0] overflow-hidden shadow-sm">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#FFF6CC]/30 transition-colors">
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

      {/* ====== BOTTOM SHORTCUTS — yellow tinted ====== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <button
          onClick={() => navigate("/events")}
          className="text-left group rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-[#E8E1D2] shadow-sm"
          style={{ background: "var(--plu-grad-yellow-soft)" }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-md">
              <Calendar className="w-5 h-5 text-[#7A5F00]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-text">Upcoming Events</p>
              <p className="text-[13px] text-[#7A5F00] mt-0.5">3 this week</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#7A5F00] group-hover:translate-x-1 transition-all shrink-0" />
          </div>
        </button>

        <button
          onClick={() => navigate("/officers")}
          className="text-left group rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-[#E8E1D2] shadow-sm"
          style={{ background: "var(--plu-grad-yellow-soft)" }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-md">
              <Users className="w-5 h-5 text-[#7A5F00]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-bold text-text">Officers Directory</p>
              <p className="text-[13px] text-[#7A5F00] mt-0.5">National & regional leadership</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#7A5F00] group-hover:translate-x-1 transition-all shrink-0" />
          </div>
        </button>
      {/* === PLU IDENTITY & CORE VALUES === */}
      <div className="mt-8 mb-8 animate-stagger-6">
        <Card className="border-brand-yellow/50 bg-gradient-to-br from-white to-[#FFFDF0]">
          <CardBody className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-black flex items-center justify-center">
                <span className="text-brand-yellow text-lg font-black">🦁</span>
              </div>
              <div>
                <h2 className="text-xl font-black text-text tracking-tight">The PLU Standard</h2>
                <p className="text-xs text-muted font-medium uppercase tracking-wider">Our Core Values</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3">
              {pluCoreValues.map((v, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl bg-white border border-[#E5E5DD]">
                  <div className="w-6 h-6 rounded-full bg-[#FFD400] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-black text-[10px] font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text leading-tight">{v.title}</p>
                    <p className="text-[11px] text-muted leading-snug mt-0.5">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#E5E5DD] flex items-center justify-between">
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest">
                Vision: A united, patriotic, disciplined, prosperous, self-reliant and sovereign Uganda.
              </p>
              <span className="text-[10px] font-black text-black bg-[#FFD400] px-2 py-1 rounded">
                ONE GOD, ONE PEOPLE, ONE ARMY
              </span>
            </div>
          </CardBody>
        </Card>
      </div>

      </div>
    </div>
  );
}


