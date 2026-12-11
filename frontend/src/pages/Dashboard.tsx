import { useState, useEffect } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import {
  Shield, MapPin, ShieldAlert, CheckCircle2, ChevronRight,
  Users, Calendar, Award, TrendingUp, ArrowRight, Activity, FileText, Sparkles
} from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function Dashboard() {
  const navigate = useNavigate();
  const { member } = useAuth() as any; const user = member;
  const userName = user?.name || "Member";
  const firstName = userName.split(" ")[0];
  const pcNumber = user?.pcNumber || "--";
  const heroImages = [
    "/images/GEN.jpg",
    "/images/slide-1-home.webp",
    "/images/G1W5oAuWsAAzduT.jpg",
    "/images/plu-home-nation-moving-together.jpg"
  ];
  const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
    heroImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
    { label: "Total Cadres",     value: "124,592", trend: "+12.5%", icon: Users,        tone: "info"    as const },
    { label: "Active Regions",   value: "42 / 45", trend: "93%",    icon: MapPin,       tone: "success" as const },
    { label: "Pending Reports",  value: "18",      trend: "Urgent", icon: ShieldAlert,  tone: "warning" as const },
    { label: "Verified Members", value: "98,201",  trend: "+8.2%",  icon: CheckCircle2, tone: "accent"  as const },
  ];

  const toneBg: Record<string, string> = {
    info:    "bg-[#FFF8E1] text-[#E5B800]",
    success: "bg-[#E8F5E8] text-[#008A05]",
    warning: "bg-[#FFE5E8] text-[#E60012]",
    accent:  "bg-[#FFF8E1] text-[#E5B800]",
  };

  const quickActions = [
    { label: "Verify a Member",         desc: "Check PC or PO number",    path: "/verify",   icon: Shield },
    { label: "Browse Officers",         desc: "See the full directory",   path: "/officers", icon: Users },
    { label: "View my membership card", desc: "Show, share or download",  path: "/my-card",  icon: Award },
  ];

  const activity = [
    { icon: CheckCircle2, text: "You verified 3 members today",      time: "2 hours ago",  color: "text-[#008A05] bg-[#E8F5E8]" },
    { icon: FileText,     text: "New directive from National Office", time: "8 hours ago", color: "text-[#E5B800] bg-[#FFF8E1]" },
    { icon: ShieldAlert,  text: "2 photos awaiting your review",     time: "1 day ago",    color: "text-[#E60012] bg-[#FFE5E8]" },
    { icon: Users,        text: "Okot Michael appointed Northern",   time: "3 days ago",   color: "text-[#E5B800] bg-[#FFF8E1]" },
  ];

  return (
    <PageHeader title="Home" variant="user">
      <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">

      {/* ============================================================ */}
      {/* 1. HERO: PLU Identity + Welcome — comes FIRST */}
      {/* ============================================================ */}
      <div className="relative mb-4 rounded-2xl overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="relative px-6 sm:px-10 py-6 sm:py-14 text-black">
          <div className="flex items-center gap-3 mb-4">
            <img src="/plu-lion-logo.png" alt="PLU" className="w-14 h-14 rounded-full ring-4 ring-black/20" />
            <div>
              <p className="text-[11px] font-black tracking-[0.25em] uppercase text-black/80">
                Patriotic League of Uganda
              </p>
              <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-black/60">
                One God · One People · One Army
              </p>
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-sm">
            Welcome back, {firstName}
          </h1>
          <p className="text-[15px] sm:text-base text-black/85 mb-4 leading-relaxed font-medium">
            To mobilise Ugandans to fulfil their civic duties as citizens of this land, for the benefit of society as a whole.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/corruption/report")}
              className="bg-[#000000] text-[#FFD400] font-bold px-6 py-3 rounded-xl hover:bg-[#1A1A1A] active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" /> Report Corruption
            </button>
            <button
              onClick={() => navigate("/verify")}
              className="bg-white/95 text-black font-bold px-6 py-3 rounded-xl hover:bg-white active:scale-95 transition-all shadow-lg flex items-center gap-2"
            >
              <Shield className="w-4 h-4" /> Verify Member
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. ALERT: Urgent action needed — right below hero */}
      {/* ============================================================ */}
      <button
        onClick={() => navigate("/admin")}
        className="w-full mb-4 flex items-center gap-4 p-4 rounded-2xl border-2 border-[#E60012]/30 hover:border-[#E60012] hover:shadow-lg transition-all text-left group bg-[#FFE5E8]"
      >
        <div className="relative shrink-0">
          <div className="w-11 h-11 rounded-full bg-[#E60012] flex items-center justify-center shadow-md">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#FFD400] animate-pulse border-2 border-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[15px] font-bold text-black">18 pending reports need review</p>
          <p className="text-[13px] text-black/70 mt-0.5">Tap to open the queue — urgent attention needed</p>
        </div>
        <ChevronRight className="w-5 h-5 text-[#E60012] group-hover:translate-x-1 transition-all shrink-0" />
      </button>

      {/* ============================================================ */}
      {/* 3. MEMBERSHIP CARD + PLU STANDARD side by side */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 mb-4">
        {/* Membership Card (2/5 width) */}
        <div className="lg:col-span-2">
          <button
            onClick={() => navigate("/my-card")}
            className="w-full h-full text-left rounded-2xl overflow-hidden p-6 relative group shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            style={{ background: "linear-gradient(135deg, #000000 0%, #1A1A1A 50%, #FFD400 100%)" }}
          >
            <div className="absolute -right-8 -top-8 opacity-20 group-hover:opacity-30 transition-opacity">
              <img src="/plu-lion-logo.png" alt="" className="w-40 h-40 rounded-full object-contain" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <img src="/plu-lion-logo.png" alt="PLU" className="w-7 h-7 rounded-md" />
                <span className="text-[#FFD400] font-black text-xs tracking-widest">PLU MEMBER</span>
              </div>
              <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">Member Name</p>
              <p className="text-white font-bold text-lg mb-5 truncate">{userName}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] text-white/60 uppercase tracking-wider mb-1">PC Number</p>
                  <p className="text-[#FFD400] font-mono font-semibold text-base">{pcNumber}</p>
                </div>
                <div className="flex items-center gap-2 text-[#FFD400] text-[13px] font-semibold group-hover:gap-2 transition-all">
                  View <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/20 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD400]" />
                <span className="text-white/90 text-xs font-semibold">Verified Member</span>
              </div>
            </div>
          </button>
        </div>

        {/* THE PLU STANDARD (3/5 width) — Now promoted! */}
        <div className="lg:col-span-3">
          <Card className="h-full border-[#FFD400] bg-gradient-to-br from-[#FFF8E1] to-white">
            <CardBody className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <img src="/plu-lion-logo.png" alt="PLU" className="w-10 h-10 rounded-full" />
                <div>
                  <h2 className="text-lg font-black text-black tracking-tight">The PLU Standard</h2>
                  <p className="text-[11px] text-[#E5B800] font-bold uppercase tracking-wider">Our Core Values</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {pluCoreValues.slice(0, 6).map((v, i) => (
                  <div key={i} className="flex gap-2 p-2 rounded-lg bg-white border border-[#FFD400]/30">
                    <div className="w-5 h-5 rounded-full bg-[#FFD400] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-black text-[9px] font-black">{i + 1}</span>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-black leading-tight">{v.title}</p>
                      <p className="text-[10px] text-black/60 leading-snug mt-0.5">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate("/manifesto")}
                className="w-full text-center text-[11px] font-bold text-[#E60012] hover:underline flex items-center justify-center gap-2"
              >
                See all 10 Core Values <ArrowRight className="w-3 h-3" />
              </button>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. STATS — 4 cards in a row */}
      {/* ============================================================ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`animate-stagger-${i + 1} bg-white border border-[#E5E5E5] rounded-2xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-full ${toneBg[s.tone]} flex items-center justify-center`}>
                <s.icon className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-[#F7F7F7] text-black/60">{s.trend}</span>
            </div>
            <p className="text-[11px] uppercase tracking-wider text-black/60 font-bold mb-1">{s.label}</p>
            <p className="text-[26px] sm:text-[28px] font-black text-black leading-none tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* ============================================================ */}
      {/* 5. QUICK ACTIONS */}
      {/* ============================================================ */}
      <Card className="mb-4">
        <CardBody className="p-6">
          <h3 className="text-[17px] font-bold text-black mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FFD400]" /> Quick Actions
          </h3>
          <div className="space-y-2">
            {quickActions.map(a => (
              <button
                key={a.path}
                onClick={() => navigate(a.path)}
                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-[#FFF8E1] transition-all group text-left hover:translate-x-1"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform bg-gradient-to-br from-[#FFD400] to-[#E5B800]">
                  <a.icon className="w-5 h-5 text-black" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-semibold text-black">{a.label}</p>
                  <p className="text-[13px] text-black/60 mt-0.5 truncate">{a.desc}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-black/40 group-hover:text-[#E60012] group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* ============================================================ */}
      {/* 6. BROADCASTS */}
      {/* ============================================================ */}
      <div className="mb-4">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-xl font-black text-black flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#E60012]" /> National Broadcasts
          </h2>
          <button className="text-[14px] font-bold text-[#E60012] hover:underline flex items-center gap-2">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/admin")}
            className="text-left bg-white border border-[#E5E5E5] rounded-xl overflow-hidden hover:shadow-xl hover:border-[#FFD400] hover:-translate-y-1 transition-all group"
          >
            <div className="h-2" style={{ background: "linear-gradient(90deg, #FFD400, #E5B800)" }} />
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-black uppercase tracking-wider px-2 py-1 rounded bg-[#FFF8E1] text-[#E5B800]">Directive</span>
                <span className="text-[11px] text-black/50">Today, 08:00</span>
              </div>
              <h3 className="text-base font-black text-black mb-2 group-hover:text-[#E5B800]">National Membership Drive Phase 2</h3>
              <p className="text-[13px] text-black/70 leading-relaxed mb-3 line-clamp-2">All Regional Coordinators must submit weekly registration numbers.</p>
              <div className="flex items-center gap-2 text-[13px] font-bold text-[#E5B800]">Read directive <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" /></div>
            </div>
          </button>
          <button
            onClick={() => navigate("/corruption/report")}
            className="text-left bg-white border border-[#E5E5E5] rounded-xl overflow-hidden hover:shadow-xl hover:border-[#E60012] hover:-translate-y-1 transition-all group"
          >
            <div className="h-2" style={{ background: "linear-gradient(90deg, #E60012, #B8000E)" }} />
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-black uppercase tracking-wider px-2 py-1 rounded bg-[#FFE5E8] text-[#E60012]">Security Alert</span>
                <span className="text-[11px] text-black/50">Yesterday</span>
              </div>
              <h3 className="text-base font-black text-black mb-2 group-hover:text-[#E60012]">Election Integrity Measures</h3>
              <p className="text-[13px] text-black/70 leading-relaxed mb-3 line-clamp-2">New task force deployed to Eastern region.</p>
              <div className="flex items-center gap-2 text-[13px] font-bold text-[#E60012]">Reporting tool <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" /></div>
            </div>
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 7. RECENT ACTIVITY */}
      {/* ============================================================ */}
      <div className="mb-4">
        <h2 className="text-xl font-black text-black mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#E60012]" /> Recent Activity
        </h2>
        <div className="bg-white border border-[#E5E5E5] rounded-xl divide-y divide-[#F7F7F7] overflow-hidden">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#FFF8E1]/50 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${a.color}`}>
                <a.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-black truncate">{a.text}</p>
                <p className="text-[12px] text-black/50 mt-0.5">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 8. BOTTOM SHORTCUTS */}
      {/* ============================================================ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button onClick={() => navigate("/events")} className="text-left group bg-[#FFF8E1] border border-[#FFD400]/40 rounded-xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
              <Calendar className="w-5 h-5 text-[#E5B800]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-black">Upcoming Events</p>
              <p className="text-[12px] text-black/60 mt-0.5">3 this week</p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#E5B800] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>
        <button onClick={() => navigate("/officers")} className="text-left group bg-[#FFF8E1] border border-[#FFD400]/40 rounded-xl p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
              <Users className="w-5 h-5 text-[#E5B800]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-black">Officers Directory</p>
              <p className="text-[12px] text-black/60 mt-0.5">National & regional leadership</p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#E5B800] group-hover:translate-x-0.5 transition-all" />
          </div>
        </button>
      </div>
      </div>
    </PageHeader>
  );
}













