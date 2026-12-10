import { useEffect, useState } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import LanguageSwitcher from "../components/LanguageSwitcher";
import {
  LogOut, MapPin, Shield, User, Award, Bell, ChevronRight, ChevronDown,
  CheckCircle2, AlertCircle, Clock, Phone, Mail, Calendar, ArrowRight,
  Printer, Download, Share2, TrendingUp, FileWarning, Eye, Sparkles, Crown, Users,
  Loader2
} from "lucide-react";

interface Member {
  pcNumber: string;
  name: string;
  phone: string | null;
  email: string | null;
  photoPath: string | null;
  photoStatus: string;
  photoRejectionReason: string | null;
  status: string;
  role: string;
  pathway: string;
  location: string;
  region: string | null;
  subCounty: string | null;
  village: string | null;
  country: string | null;
  isDiaspora: boolean;
  age: number | null;
  sex: string | null;
  identityNumber: string | null;
  createdAt: string;
  isAdmin: boolean;
  isReviewer: boolean;
}

interface ActivityEntry {
  id: string;
  action: string;
  createdAt: string;
}

const STATUS_CONFIG: Record<string, { bg: string; text: string; ring: string; label: string; dot: string }> = {
  ACTIVE:    { bg: "bg-emerald-500", text: "text-white",   ring: "ring-emerald-400/50", label: "Verified",  dot: "bg-emerald-400" },
  TENTATIVE: { bg: "bg-amber-400",   text: "text-ink-900", ring: "ring-amber-300/50",   label: "Tentative", dot: "bg-amber-500" },
  SUSPENDED: { bg: "bg-rose-500",    text: "text-white",   ring: "ring-rose-400/50",    label: "Suspended", dot: "bg-rose-400" },
  REJECTED:  { bg: "bg-rose-500",    text: "text-white",   ring: "ring-rose-400/50",    label: "Rejected",  dot: "bg-rose-400" },
};

const PHOTO_STATUS_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  APPROVED: { bg: "bg-emerald-500", text: "text-white",   label: "Approved" },
  PENDING:  { bg: "bg-amber-400",   text: "text-ink-900", label: "Pending" },
  REJECTED: { bg: "bg-rose-500",    text: "text-white",   label: "Rejected" },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { token, logout } = useAuth() as any;
  const [member, setMember] = useState<Member | null>(null);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAllInfo, setShowAllInfo] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [cardSide, setCardSide] = useState<"front"|"back">("front");
  const [photoError, setPhotoError] = useState(false);
  const [photoRetryKey, setPhotoRetryKey] = useState(Date.now());

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    const headers = { Authorization: "Bearer " + token };
    Promise.all([
      fetch(api("/members/me"), { headers }).then(r => {
        if (r.status === 401) { logout(); navigate("/login"); throw new Error("Session expired"); }
        if (!r.ok) throw new Error("Could not load profile");
        return r.json();
      }),
      fetch(api("/members/me/activity"), { headers })
        .then(r => r.ok ? r.json() : { entries: [] })
        .catch(() => ({ entries: [] })),
    ])
      .then(([m, a]) => {
        setMember(m);
        setPhotoError(false);
        setPhotoRetryKey(Date.now());
        setActivity(a.entries || []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [token, navigate, logout]);

  if (loading) {
    return (
      <div className="min-h-screen bg-ink-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-plu-yellow animate-spin mx-auto mb-3" />
          <p className="text-sm text-ink-500 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-ink-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full text-center border border-ink-100">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
          <p className="text-sm text-ink-700 mb-4">{error}</p>
          <button onClick={() => window.location.reload()}
            className="w-full py-3 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!member) return null;

  const sc = STATUS_CONFIG[member.status] || STATUS_CONFIG.TENTATIVE;
  const psc = PHOTO_STATUS_CONFIG[member.photoStatus] || PHOTO_STATUS_CONFIG.PENDING;

  const memberSince = new Date(member.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
  });

  const memberSinceRelative = (() => {
    const days = Math.floor((Date.now() - new Date(member.createdAt).getTime()) / 86400000);
    if (days === 0) return "today";
    if (days === 1) return "1 day ago";
    if (days < 30) return days + " days ago";
    const months = Math.floor(days / 30);
    return months === 1 ? "1 month ago" : months + " months ago";
  })();

  const maskedId = member.identityNumber
    ? "•••• " + member.identityNumber.slice(-4)
    : "Not provided";

  const locationFull = member.pathway === "DIASPORA"
    ? member.country || "Diaspora"
    : [member.village, member.subCounty, member.location].filter(Boolean).join(", ");

  const photoUrl = member.photoPath
    ? member.photoPath + (member.photoPath.includes("?") ? "&" : "?") + "v=" + photoRetryKey
    : null;

  const quickActions = [
    { label: "Verify",   icon: Shield,      path: "/verify",            bg: "bg-rose-50",     color: "text-rose-600" },
    { label: "Endorse",  icon: Award,       path: "/endorse",           bg: "bg-yellow-50",   color: "text-yellow-600" },
    { label: "Events",   icon: Calendar,    path: "/events",            bg: "bg-blue-50",     color: "text-blue-600" },
    { label: "Alerts",   icon: Bell,        path: "/notifications",     bg: "bg-violet-50",   color: "text-violet-600" },
    { label: "Report",   icon: FileWarning, path: "/corruption/report", bg: "bg-orange-50",   color: "text-orange-600" },
    { label: "Officers", icon: Users,       path: "/officers",          bg: "bg-emerald-50",  color: "text-emerald-600" },
  ];

  const benefits = [
    { icon: Shield,  title: "Verified ID",       desc: "Permanent PLU identity" },
    { icon: Calendar,title: "Event Access",      desc: "All Uganda & diaspora" },
    { icon: Award,   title: "Endorse Leaders",   desc: "Party primaries" },
    { icon: Crown,   title: "Physical Card",     desc: "Printed on approval" },
  ];

  function activityLabel(action: string): string {
    const labels: Record<string, string> = {
      REGISTER: "Account created", LOGIN: "Signed in", LOGIN_MFA: "Signed in with 2FA",
      PHOTO_UPDATED: "ID photo uploaded", PHOTO_APPROVED: "ID photo approved",
      PHOTO_REJECTED: "ID photo rejected", PROFILE_UPDATED: "Profile updated",
      REVIEW_APPROVED: "Membership approved", REVIEW_REJECTED: "Membership rejected",
      ENDORSEMENT_CREATED: "Endorsement recorded",
    };
    return labels[action] || action.replace(/_/g, " ").toLowerCase();
  }

  function timeAgo(iso: string): string {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + "m ago";
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + "h ago";
    return Math.floor(hrs / 24) + "d ago";
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-ink-50 via-white to-ink-50 pb-24">

      {/*  HEADER  */}
      <header className="bg-ink-900 sticky top-0 z-30 shadow-2xl border-b border-white/5 animate-slide-down">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <img src="/plu-logo-96.png" alt="PLU" className="w-9 h-9 rounded-full ring-2 ring-plu-yellow/50" />
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-ink-900"></div>
            </div>
            <div>
              <p className="text-[10px] font-black text-plu-yellow tracking-[0.2em] uppercase">PLU Mobi</p>
              <p className="text-[10px] text-white/40 font-medium">Member Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher variant="icon" />
            <button onClick={() => navigate("/notifications")} aria-label="Notifications"
              className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 transition active:scale-95">
              <Bell className="w-4 h-4" />
            </button>
            <button onClick={() => { logout(); navigate("/login"); }} aria-label="Log out"
              className="p-2 rounded-full bg-white/5 text-white hover:bg-white/10 transition active:scale-95">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-5 space-y-5 stagger">

        {/* My Card Quick Access */}
        <div className="card p-4 bg-gradient-to-r from-ink-900 to-ink-800 text-white border border-plu-yellow/30 flex items-center justify-between">
          <div>
            <p className="text-xs text-plu-yellow font-bold uppercase tracking-wider">My Membership</p>
            <p className="text-sm text-white/80 mt-1">View your QR card, download PDF, or share</p>
          </div>
          <button onClick={() => navigate("/my-card")} className="px-4 py-2 bg-plu-yellow text-ink-900 font-bold text-sm rounded-lg hover:bg-yellow-300 whitespace-nowrap">
            View Card
          </button>
        </div>

        {/* My Points & Rewards */}
        <div className="card p-3 flex items-center justify-between bg-gradient-to-r from-yellow-50 to-amber-50 border border-plu-yellow/40">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-plu-yellow">★</span>
            <div>
              <p className="text-xs font-bold text-ink-900">My Points & Rewards</p>
              <p className="text-[10px] text-ink-500">Earn points, unlock badges</p>
            </div>
          </div>
          <button onClick={() => navigate("/me/points")} className="px-3 py-1.5 bg-plu-yellow text-ink-900 font-bold text-xs rounded-lg hover:bg-yellow-300">
            View
          </button>
        </div>

        {/* Training Center */}
        <div className="card p-3 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-plu-yellow">★</span>
            <div>
              <p className="text-xs font-bold text-ink-900">Training Center</p>
              <p className="text-[10px] text-ink-500">Learn party skills, earn certificates</p>
            </div>
          </div>
          <button onClick={() => navigate("/training")} className="px-3 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700">
            Start
          </button>
        </div>

        {/*  1. HERO CARD  */}
        <section aria-label="Membership card" className="relative rounded-3xl overflow-hidden shadow-2xl animate-fade-up sweep-overlay">
          <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900"></div>
          <div className="absolute inset-0 opacity-[0.08]" style={{
            backgroundImage: "repeating-linear-gradient(45deg, #ffff01 0, #ffff01 1.5px, transparent 1.5px, transparent 12px)"
          }}></div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-plu-yellow/15 rounded-full blur-3xl -mr-24 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-plu-red/15 rounded-full blur-3xl -ml-20 -mb-20"></div>

          <div className="relative z-10">
            <div className="px-5 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1 h-7 bg-plu-yellow rounded-full"></div>
                <div>
                  <p className="text-[9px] font-black text-plu-yellow uppercase tracking-[0.25em]">Patriotic League</p>
                  <p className="text-[8px] text-white/40 uppercase tracking-[0.15em]">Membership Card</p>
                </div>
              </div>
              <div className={"flex items-center gap-1.5 px-3 py-1 rounded-full ring-2 " + sc.bg + " " + sc.text + " " + sc.ring}>
                <span className={"w-1.5 h-1.5 rounded-full " + sc.dot + " animate-pulse"}></span>
                <span className="text-[10px] font-black uppercase tracking-wider">{sc.label}</span>
              </div>
            </div>

            <div className="px-5 py-3 flex gap-4">
              <div className="relative flex-shrink-0">
                <div className="w-24 h-28 rounded-xl overflow-hidden ring-2 ring-plu-yellow/60 bg-ink-700 flex items-center justify-center shadow-[0_15px_40px_-12px_rgba(255,255,1,0.5)]">
                  {photoUrl && !photoError ? (
                    <img src={photoUrl} alt={member.name} className="w-full h-full object-cover"
                      onError={() => setPhotoError(true)} />
                  ) : (
                    <div className="text-center px-1">
                      <User className="w-8 h-8 text-white/30 mx-auto mb-1" />
                      <button type="button"
                        onClick={(e) => { e.stopPropagation(); setPhotoError(false); setPhotoRetryKey(Date.now()); }}
                        className="text-[8px] text-plu-yellow uppercase tracking-wider font-bold hover:underline">
                        Retry
                      </button>
                    </div>
                  )}
                </div>
                <div className={"absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full ring-1 ring-ink-900 " + psc.bg + " " + psc.text}>
                  <span className="text-[8px] font-black uppercase tracking-wider">{psc.label}</span>
                </div>
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  <p className="text-[8px] text-white/40 uppercase tracking-[0.2em] mb-0.5 font-bold">Name</p>
                  <p className="text-base font-black text-white leading-tight truncate">{member.name}</p>
                </div>
                <div>
                  <p className="text-[8px] text-white/40 uppercase tracking-[0.2em] mb-0.5 font-bold">PC Number</p>
                  <p className="text-base font-black text-plu-yellow font-mono tracking-tight">{member.pcNumber}</p>
                </div>
                <div>
                  <p className="text-[8px] text-white/40 uppercase tracking-[0.2em] mb-0.5 font-bold">Location</p>
                  <p className="text-xs text-white/80 truncate font-medium">{locationFull || "—"}</p>
                </div>
              </div>
            </div>

            <div className="px-5 py-2 border-t border-white/10 grid grid-cols-3 gap-1 text-[8px] text-white/40 uppercase tracking-wider font-bold">
              <div>
                <p className="text-[7px] text-white/30">Issued</p>
                <p className="text-white/80">{memberSince}</p>
              </div>
              <div>
                <p className="text-[7px] text-white/30">Expires</p>
                <p className="text-white/80">{new Date(new Date(member.createdAt).setFullYear(new Date(member.createdAt).getFullYear() + 5)).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</p>
              </div>
              <div className="text-right">
                <p className="text-[7px] text-white/30">Serial</p>
                <p className="text-plu-yellow/80 font-mono">{member.pcNumber.replace("PC-", "PLU")}-{new Date(member.createdAt).getFullYear()}</p>
              </div>
            </div>

          </div>
        </section>

        {/*  1b. CARD ACTIONS (white, below card)  */}
        <section aria-label="Card actions" className="grid grid-cols-4 gap-2">
          <button
            onClick={() => { setShowCard(true); setCardSide("front"); }}
            className="flex flex-col items-center gap-1 py-3 bg-white rounded-xl shadow-md border border-ink-100 hover:shadow-lg hover:border-plu-yellow/40 active:scale-95 transition animate-pop"
          >
            <div className="w-9 h-9 rounded-full bg-plu-yellow flex items-center justify-center">
              <Eye className="w-4 h-4 text-ink-900" />
            </div>
            <span className="text-[10px] font-bold text-ink-900 uppercase tracking-wider">View</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex flex-col items-center gap-1 py-3 bg-white rounded-xl shadow-md border border-ink-100 hover:shadow-lg hover:border-plu-yellow/40 active:scale-95 transition animate-pop"
          >
            <div className="w-9 h-9 rounded-full bg-ink-100 flex items-center justify-center">
              <Printer className="w-4 h-4 text-ink-900" />
            </div>
            <span className="text-[10px] font-bold text-ink-900 uppercase tracking-wider">Print</span>
          </button>

          <button
            onClick={() => {
              const a = document.createElement("a");
              a.href = "/api/members/me/card.pdf";
              a.setAttribute("download", "PLU-" + member.pcNumber + ".pdf");
              document.body.appendChild(a);
              a.click();
              a.remove();
            }}
            disabled={member.photoStatus !== "APPROVED"}
            title={member.photoStatus !== "APPROVED" ? "Available after approval" : "Download PDF"}
            className="flex flex-col items-center gap-1 py-3 bg-white rounded-xl shadow-md border border-ink-100 hover:shadow-lg hover:border-plu-yellow/40 active:scale-95 transition disabled:opacity-50 disabled:cursor-not-allowed animate-pop"
          >
            <div className="w-9 h-9 rounded-full bg-ink-100 flex items-center justify-center">
              <Download className="w-4 h-4 text-ink-900" />
            </div>
            <span className="text-[10px] font-bold text-ink-900 uppercase tracking-wider">PDF</span>
          </button>

          <button
            onClick={() => {
              const text = "I am a member of the Patriotic League of Uganda. PC: " + member.pcNumber;
              if (navigator.share) navigator.share({ title: "My PLU Membership", text }).catch(() => {});
              else if (navigator.clipboard) { navigator.clipboard.writeText(text); alert("Copied"); }
            }}
            className="flex flex-col items-center gap-1 py-3 bg-white rounded-xl shadow-md border border-ink-100 hover:shadow-lg hover:border-plu-yellow/40 active:scale-95 transition animate-pop"
          >
            <div className="w-9 h-9 rounded-full bg-ink-100 flex items-center justify-center">
              <Share2 className="w-4 h-4 text-ink-900" />
            </div>
            <span className="text-[10px] font-bold text-ink-900 uppercase tracking-wider">Share</span>
          </button>
        </section>

        {/*  1c. MEMBER DETAILS (all signup data)  */}
        <section aria-label="Member details" className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100 animate-fade-up">
          <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-plu-yellow" /> Member Details
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Full Name</p>
              <p className="text-sm text-ink-900 font-semibold">{member.name}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">PC Number</p>
              <p className="text-sm text-ink-900 font-mono font-semibold">{member.pcNumber}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Phone</p>
              <p className="text-sm text-ink-900">{member.phone || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Email</p>
              <p className="text-sm text-ink-900 break-all">{member.email || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Sex</p>
              <p className="text-sm text-ink-900">{member.sex || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Age</p>
              <p className="text-sm text-ink-900">{member.age ?? "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Pathway</p>
              <p className="text-sm text-ink-900">{member.pathway === "DIASPORA" ? "Diaspora" : "Uganda"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Role</p>
              <p className="text-sm text-ink-900">{member.role}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">District</p>
              <p className="text-sm text-ink-900">{member.location || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Sub-county</p>
              <p className="text-sm text-ink-900">{member.subCounty || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Village</p>
              <p className="text-sm text-ink-900">{member.village || "—"}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Region</p>
              <p className="text-sm text-ink-900">{member.region || "—"}</p>
            </div>
            {member.isDiaspora && (
              <div>
                <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Country</p>
                <p className="text-sm text-ink-900">{member.country || "—"}</p>
              </div>
            )}
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">National ID</p>
              <p className="text-sm text-ink-900 font-mono">{maskedId}</p>
            </div>
            <div>
              <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold mb-0.5">Member Since</p>
              <p className="text-sm text-ink-900">{memberSince}</p>
            </div>
          </div>
        </section>

        {/*  2. STATUS ALERT  */}
        {member.photoStatus === "PENDING" && (
          <section role="status" aria-label="Status" className="bg-gradient-to-r from-amber-50 to-amber-100/60 border border-amber-200 rounded-2xl p-4 shadow-sm animate-slide-down">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-amber-900 mb-0.5">Photo awaiting review</p>
                <p className="text-xs text-amber-800/80 leading-relaxed">Your ID photo is being reviewed. Approval typically takes up to 24 hours. Your PLU card will be issued after approval.</p>
              </div>
            </div>
          </section>
        )}

        {member.photoStatus === "REJECTED" && (
          <section role="alert" aria-label="Status" className="bg-gradient-to-r from-rose-50 to-rose-100/60 border border-rose-200 rounded-2xl p-4 shadow-sm animate-slide-down animate-shake">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-rose-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-rose-900 mb-0.5">Photo rejected</p>
                <p className="text-xs text-rose-800/80 leading-relaxed mb-1">{member.photoRejectionReason || "Your photo did not meet ID requirements."}</p>
                <p className="text-xs text-rose-700/70">Contact support@plu-mobi.test to re-upload.</p>
              </div>
            </div>
          </section>
        )}

        {member.status === "ACTIVE" && member.photoStatus === "APPROVED" && (
          <section role="status" aria-label="Status" className="bg-gradient-to-r from-emerald-50 to-emerald-100/60 border border-emerald-200 rounded-2xl p-4 shadow-sm animate-slide-down">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-emerald-900 mb-0.5">Full member</p>
                <p className="text-xs text-emerald-800/80 leading-relaxed">Your PLU card is active and verified. You can verify members and endorse candidates.</p>
              </div>
            </div>
          </section>
        )}

        {/*  3. QUICK ACTIONS  */}
        <section aria-label="Quick actions" className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100 animate-fade-up">
          <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-plu-yellow" /> Quick Actions
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {quickActions.map(a => {
              const Icon = a.icon;
              return (
                <button key={a.label} onClick={() => navigate(a.path)}
                  className="group flex flex-col items-center gap-2 p-3 rounded-xl bg-ink-50 hover:bg-white hover:shadow-md active:scale-[0.96] transition-all min-h-[88px] border border-transparent hover:border-ink-100 focus:outline-none focus:ring-2 focus:ring-plu-yellow">
                  <div className={"w-10 h-10 rounded-xl flex items-center justify-center " + a.bg + " group-hover:scale-110 transition-transform"}>
                    <Icon className={"w-5 h-5 " + a.color} />
                  </div>
                  <span className="text-[10px] font-bold text-ink-900 text-center leading-tight">{a.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/*  4. MEMBERSHIP BENEFITS  */}
        <section aria-label="Membership benefits" className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100 animate-fade-up">
          <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <Crown className="w-4 h-4 text-plu-yellow" /> Membership Benefits
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <div key={idx} className="p-3 rounded-xl bg-gradient-to-br from-ink-50 to-white border border-ink-100 hover:shadow-sm transition">
                  <Icon className="w-5 h-5 text-plu-yellow mb-1.5" />
                  <p className="text-xs font-bold text-ink-900 mb-0.5">{b.title}</p>
                  <p className="text-[10px] text-ink-500 leading-snug">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/*  5. PERSONAL INFORMATION  */}
        <section aria-label="Personal information" className="bg-white rounded-2xl shadow-lg border border-ink-100 overflow-hidden animate-fade-up">
          <button onClick={() => setShowAllInfo(!showAllInfo)}
            aria-expanded={showAllInfo}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-ink-50 transition focus:outline-none focus:ring-2 focus:ring-plu-yellow focus:ring-inset">
            <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <User className="w-4 h-4 text-plu-yellow" /> Personal Information
            </h2>
            <div className="flex items-center gap-1.5 text-[10px] text-ink-400 font-bold uppercase tracking-wider">
              {showAllInfo ? "Hide" : "Show all"}
              {showAllInfo ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </div>
          </button>
          <div className="px-5 pb-4 space-y-3">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Phone</p>
                <p className="text-sm text-ink-900 truncate">{member.phone || "—"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Email</p>
                <p className="text-sm text-ink-900 truncate">{member.email || "—"}</p>
              </div>
            </div>

            {showAllInfo && (
              <div className="space-y-3 pt-2 border-t border-ink-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Full Location</p>
                    <p className="text-sm text-ink-900">{locationFull || "—"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">National ID</p>
                    <p className="text-sm text-ink-900 font-mono">{maskedId}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Sex · Age</p>
                    <p className="text-sm text-ink-900">{[member.sex, member.age].filter(Boolean).join(" · ") || "—"}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Member Since</p>
                    <p className="text-sm text-ink-900">{memberSince} <span className="text-xs text-ink-400">({memberSinceRelative})</span></p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">Pathway</p>
                    <p className="text-sm text-ink-900">{member.pathway === "DIASPORA" ? "Diaspora" : "Uganda"}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/*  6. RECENT ACTIVITY  */}
        <section aria-label="Recent activity" className="bg-white rounded-2xl shadow-lg p-5 border border-ink-100 animate-fade-up">
          <h2 className="text-xs font-black text-ink-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-plu-yellow" /> Recent Activity
          </h2>
          {activity.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full bg-ink-100 flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-ink-300" />
              </div>
              <p className="text-sm font-bold text-ink-700 mb-1">No activity yet</p>
              <p className="text-xs text-ink-400">Your actions will appear here</p>
            </div>
          ) : (
            <div className="space-y-0">
              {activity.slice(0, 6).map((entry, idx) => (
                <div key={entry.id} className="flex items-start gap-3 py-2 animate-slide-left">
                  <div className="flex flex-col items-center">
                    <div className={"w-2 h-2 rounded-full mt-1.5 " + (idx === 0 ? "bg-plu-yellow ring-4 ring-plu-yellow/20" : "bg-ink-300")}></div>
                    {idx < Math.min(activity.length, 6) - 1 && <div className="w-px h-8 bg-ink-200 mt-1"></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-900 capitalize">{activityLabel(entry.action)}</p>
                    <p className="text-[10px] text-ink-400 uppercase tracking-wider font-bold">{timeAgo(entry.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/*  7. STAFF TOOLS  */}
        {(member.isAdmin || member.isReviewer) && (
          <section aria-label="Staff tools" className="space-y-2 animate-fade-up">
            {member.isAdmin && (
              <button onClick={() => navigate("/admin")}
                className="w-full py-3.5 bg-gradient-to-r from-ink-900 to-ink-800 text-plu-yellow font-bold text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 hover:from-ink-800 hover:to-ink-700 transition shadow-lg active:scale-[0.98]">
                <Shield className="w-4 h-4" /> Admin Panel <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {member.isReviewer && (
              <button onClick={() => navigate("/review")}
                className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-red-600 text-white font-bold text-sm uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 hover:from-red-600 hover:to-red-500 transition shadow-lg active:scale-[0.98]">
                <Shield className="w-4 h-4" /> Review Queue <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </section>
        )}

        <div className="text-center py-4">
          <p className="text-[10px] text-ink-400 uppercase tracking-[0.2em] font-bold">© 2026 Patriotic League of Uganda</p>
        </div>

      </main>

      {/*  CARD MODAL  */}
      {showCard && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowCard(false)}>
          <div className="max-w-sm w-full" onClick={e => e.stopPropagation()}>
            {/* Card preview */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-4"
              style={{ aspectRatio: "1.586" }}>
              {cardSide === "front" ? (
                <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900">
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "repeating-linear-gradient(45deg, #ffff01 0, #ffff01 1px, transparent 1px, transparent 12px)" }}></div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-plu-yellow/20 rounded-full blur-3xl -mr-16 -mt-16"></div>

                  <div className="relative z-10 p-4 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <img src="/plu-logo-96.png" alt="PLU" className="w-6 h-6 rounded-full ring-1 ring-plu-yellow/60" />
                        <div>
                          <p className="text-[7px] font-black text-plu-yellow uppercase tracking-wider">Patriotic League</p>
                          <p className="text-[6px] text-white/40 uppercase tracking-wider">of Uganda</p>
                        </div>
                      </div>
                      <span className={"text-[7px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full " + (member.status === "ACTIVE" ? "bg-emerald-500 text-white" : "bg-amber-400 text-ink-900")}>
                        {member.status === "ACTIVE" ? "Verified" : "Tentative"}
                      </span>
                    </div>

                    <div className="flex gap-2 flex-1">
                      <div className="relative">
                        <div className="w-14 h-16 rounded-md overflow-hidden ring-1 ring-plu-yellow/60 bg-ink-700 flex items-center justify-center">
                          {photoUrl && !photoError ? (
                            <img src={photoUrl} alt="" className="w-full h-full object-cover" onError={() => setPhotoError(true)} />
                          ) : (
                            <User className="w-6 h-6 text-white/30" />
                          )}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[6px] text-white/40 uppercase tracking-wider">Name</p>
                        <p className="text-[10px] font-black text-white truncate leading-tight mb-1">{member.name}</p>
                        <p className="text-[6px] text-white/40 uppercase tracking-wider">PC</p>
                        <p className="text-[10px] font-black text-plu-yellow font-mono leading-tight mb-1">{member.pcNumber}</p>
                        <p className="text-[6px] text-white/40 uppercase tracking-wider">District</p>
                        <p className="text-[8px] text-white/80 truncate">{member.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[6px] text-white/40 uppercase tracking-wider pt-2 border-t border-white/10 mt-2">
                      <span>Issued {memberSince}</span>
                      <span className="text-plu-yellow/70 font-bold">{member.role}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900">
                  <div className="relative z-10 p-4 h-full flex flex-col">
                    <p className="text-[8px] font-black text-plu-yellow uppercase tracking-widest text-center mb-2">Patriotic League of Uganda</p>
                    <div className="h-1.5 rounded-full mb-2" style={{ background: "repeating-linear-gradient(90deg, #ffff01, #ff6b6b, #4ecdc4, #a29bfe, #ffff01)" }}></div>
                    <div className="flex-1 text-[7px] text-white/80 leading-relaxed space-y-1">
                      <p className="text-[7px] font-black text-plu-yellow uppercase tracking-wider">Verify this card</p>
                      <p>Scan the QR code on the front, or visit plu-mobi.test/verify and enter your PC number.</p>
                      <div className="bg-white rounded px-2 py-1 text-center font-mono text-[7px] text-ink-900 my-1">
                        {member.pcNumber} · {member.name.split(" ").map(s => s[0]).join("").toUpperCase()}
                      </div>
                      <p className="text-[7px] font-black text-plu-yellow uppercase tracking-wider mt-1">Member details</p>
                      <p>{member.pathway === "DIASPORA" ? "Diaspora · " + (member.country || "—") : [member.subCounty, member.region].filter(Boolean).join(" · ") || "—"}</p>
                      <p className="text-[6px] text-white/50">Support: support@plu-mobi.test</p>
                    </div>
                    <div className="flex justify-between text-[6px] text-white/40 uppercase pt-2 border-t border-white/10">
                      <span>Serial · {member.pcNumber.replace("PC-", "PLU-")}-{new Date(member.createdAt).getFullYear()}</span>
                      <span className="text-plu-yellow font-black">{member.pcNumber}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Flip controls */}
            <div className="flex justify-center gap-2 mb-3">
              <button onClick={() => setCardSide("front")}
                className={"px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition " +
                  (cardSide === "front" ? "bg-plu-yellow text-ink-900" : "bg-white/10 text-white/60 hover:bg-white/20")}>
                Front
              </button>
              <button onClick={() => setCardSide("back")}
                className={"px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition " +
                  (cardSide === "back" ? "bg-plu-yellow text-ink-900" : "bg-white/10 text-white/60 hover:bg-white/20")}>
                Back
              </button>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => window.print()}
                className="py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition">
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button
                onClick={() => {
                  const a = document.createElement("a");
                  a.href = "/api/members/me/card.pdf";
                  a.setAttribute("download", "PLU-" + member.pcNumber + ".pdf");
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                }}
                disabled={member.photoStatus !== "APPROVED"}
                className="py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition disabled:opacity-40 disabled:cursor-not-allowed">
                <Download className="w-3.5 h-3.5" /> PDF
              </button>
              <button
                onClick={() => {
                  const text = "I am a member of the Patriotic League of Uganda. PC: " + member.pcNumber;
                  if (navigator.share) navigator.share({ title: "My PLU Membership", text }).catch(() => {});
                  else if (navigator.clipboard) { navigator.clipboard.writeText(text); alert("Copied"); }
                }}
                className="py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition">
                <Share2 className="w-3.5 h-3.5" /> Share
              </button>
            </div>

            <button onClick={() => setShowCard(false)}
              className="w-full mt-3 py-2 text-white/60 hover:text-white text-xs font-bold uppercase tracking-wider transition">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

