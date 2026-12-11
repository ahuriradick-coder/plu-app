import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, requestReset, confirmReset } from "../lib/auth";
import UgandaLocationSelect, { type UgandaLocation } from "../components/UgandaLocationSelect";
import DiasporaLocationSelect, { type DiasporaLocation } from "../components/DiasporaLocationSelect";
import {
  LogIn, Loader2, Eye, EyeOff, ShieldCheck, User, Lock, Mail, Phone,
  ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Globe, ChevronDown, X,
} from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const login = useAuth((s: any) => s.login);
  const verifyMfa = useAuth((s: any) => s.verifyMfa);

  const [exiting, setExiting] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [view, setView] = useState<"login"|"mfa"|"forgot"|"reset"|"register"|"success">("login");
  const [modal, setModal] = useState<null|"privacy"|"terms"|"support">(null);
  
  const [identifier, setIdentifier] = useState("");
  const [countryCode, setCountryCode] = useState("+256");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [consent, setConsent] = useState(false);

  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState<{ [k: string]: string }>({});
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  // ... (other state variables for registration) ...

  useEffect(() => {
    if (sessionStorage.getItem("plu_splash_seen")) { setShowLogin(true); return; }
    const t = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setShowLogin(true);
        sessionStorage.setItem("plu_splash_seen", "1");
      }, 900);
    }, 10000);
    return () => clearTimeout(t);
  }, []);

  function explainError(err: any): string {
    const status = err?.response?.status;
    const msg = err?.response?.data?.error || err?.response?.data?.message;
    if (msg) return msg;
    if (!err?.response || err?.code === "ERR_NETWORK")
      return "Network error. Please check your connection.";
    if (status === 429) return "Too many attempts. Please try again later.";
    if (status === 401) return "Invalid credentials. Check your PC number and PIN.";
    return "Something went wrong (" + (status || "network") + ").";
  }

  function validateLogin(): boolean {
    const fe: { [k: string]: string } = {};
    if (!identifier.trim()) fe.identifier = "PC Number or Phone is required";
    else if (identifier.includes("@") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier))
      fe.identifier = "Enter a valid email address";
    else if (/^\+?\d+$/.test(identifier.replace(/\s/g, "")) && identifier.replace(/\D/g, "").length < 9)
      fe.identifier = "Phone number is too short";
    if (!pin) fe.pin = "PIN is required";
    else if (!/^\d{6}$/.test(pin)) fe.pin = "PIN must be exactly 6 digits";
    if (!consent) fe.consent = "You must accept the Terms and Privacy Policy";
    setFieldError(fe);
    return Object.keys(fe).length === 0;
  }

  async function submitLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!validateLogin()) return;
    setBusy(true);
    try {
      let finalId = identifier.trim();
      if (/^\d+$/.test(finalId.replace(/\s/g, "")) && !finalId.startsWith("+")) {
        finalId = countryCode + finalId.replace(/\s/g, "");
      }
      const r = await login(finalId, pin, rememberMe);
      if (r.mfaRequired) { setView("mfa"); }
      else routeAfterLogin(r.member);
    } catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  function routeAfterLogin(member: any) {
    if (member?.isAdmin) {
      navigate("/admin");
      return;
    }
    if (member?.isReviewer) {
      navigate("/review");
      return;
    }
    navigate("/dashboard");
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black font-sans">
      {showLogin && (
        <div className="absolute inset-0 z-50 flex flex-col overflow-y-auto">
          {/* BACKGROUND IMAGE */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute inset-0 w-full h-full" style={{ animation: "kenBurns 25s ease-in-out infinite alternate" }}>
              <img src="/splash/mk-portrait.jpg" alt="" className="w-full h-full object-cover object-top" />
            </div>
            {/* DARK GRADIENT OVERLAY FOR READABILITY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40"></div>
          </div>

          <div className="relative z-10 flex flex-col min-h-screen">
            {/* HEADER */}
            <header className="flex items-center justify-between px-6 pt-6 pb-4">
              <div className="flex items-center gap-2">
                <img src="/plu-lion-logo.png" alt="PLU" className="w-8 h-8 rounded-full ring-2 ring-[#E5B800]/40" />
                <div>
                  <p className="text-[10px] font-bold text-[#E5B800] tracking-[0.25em] uppercase">PLU Mobi</p>
                  <p className="text-[9px] text-white/50 font-medium">v3.0 · Secure</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-green-500/20 border border-green-400/30 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-[9px] text-green-300 font-bold uppercase tracking-wider">Online</span>
                </div>
              </div>
            </header>

            <div className="flex-1"></div>

            {/* HERO TEXT */}
            <div className="px-8 mb-6">
              <p className="text-sm font-bold text-[#E5B800] uppercase tracking-[0.3em] mb-3">Welcome to</p>
              <h1 className="text-4xl font-black text-white leading-[1.1] tracking-tight mb-3 drop-shadow-lg">
                Patriotic<br />League of<br /><span className="text-[#E5B800]">Uganda</span>
              </h1>
              <p className="text-sm text-gray-300 leading-relaxed max-w-xs font-medium drop-shadow-md">
                Sign in to manage your membership, verify cadres, and stay connected with the movement.
              </p>
            </div>

            {/* LOGIN FORM CARD */}
            <div className="px-6 pb-8">
              <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 shadow-2xl">

                {error && (
                  <div className="mb-4 p-3 bg-red-500/90 text-white rounded-xl text-xs font-medium flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {view === "login" && (
                  <form onSubmit={submitLogin} className="space-y-4" noValidate>
                    <div>
                      <label className="block text-[10px] font-bold text-white/90 uppercase tracking-widest mb-2">
                        PC Number or Phone
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={identifier}
                          onChange={e => { setIdentifier(e.target.value); setFieldError(f => ({ ...f, identifier: "" })); }}
                          placeholder="e.g. PC-001 or +256..."
                          className={`w-full pl-11 pr-10 py-3.5 bg-black/40 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all text-sm ${fieldError.identifier ? "border-red-500/60" : "border-white/20"}`}
                        />
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                      </div>
                      {fieldError.identifier && <p className="text-[11px] text-red-400 mt-1.5">{fieldError.identifier}</p>}
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-[10px] font-bold text-white/90 uppercase tracking-widest">6-Digit PIN</label>
                        <button type="button" className="text-[10px] text-[#E5B800] hover:text-yellow-300 font-bold">Forgot PIN?</button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPin ? "text" : "password"}
                          maxLength={6}
                          value={pin}
                          onChange={e => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setFieldError(f => ({ ...f, pin: "" })); }}
                          placeholder="••••••"
                          className={`w-full pl-11 pr-11 py-3.5 bg-black/40 border rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all text-sm tracking-widest ${fieldError.pin ? "border-red-500/60" : "border-white/20"}`}
                        />
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                        <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition p-1">
                          {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {fieldError.pin && <p className="text-[11px] text-red-400 mt-1.5">{fieldError.pin}</p>}
                    </div>

                    <div className="space-y-2.5">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-white/20 bg-white/5 accent-[#E5B800]" />
                        <span className="text-xs text-white/80">Keep me signed in</span>
                      </label>
                      <label className="flex items-start gap-2 cursor-pointer select-none">
                        <input type="checkbox" checked={consent} onChange={e => { setConsent(e.target.checked); setFieldError(f => ({ ...f, consent: "" })); }} className="w-4 h-4 mt-0.5 rounded border-white/20 bg-white/5 accent-[#E5B800]" />
                        <span className="text-xs text-white/80 leading-snug">
                          I agree to the <button type="button" className="text-[#E5B800] underline">Terms</button> and <button type="button" className="text-[#E5B800] underline">Privacy Policy</button>
                        </span>
                      </label>
                      {fieldError.consent && <p className="text-[11px] text-red-400">{fieldError.consent}</p>}
                    </div>

                    <button type="submit" disabled={busy} className="w-full mt-2 py-3.5 bg-[#E5B800] text-black font-black text-sm uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-300 active:scale-[0.98] disabled:opacity-50 transition-all shadow-[0_8px_24px_rgba(229,184,0,0.25)] min-h-[48px]">
                      {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                      {busy ? "Signing in..." : "Sign In"}
                    </button>

                    <div className="text-center pt-2">
                      <p className="text-xs text-white/80">
                        New to PLU?{" "}
                        <button type="button" onClick={() => setView("register")} className="text-[#E5B800] font-bold hover:text-yellow-300 inline-flex items-center gap-1">Create Account <ArrowRight className="w-3 h-3" /></button>
                      </p>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-white/50">
                <button className="hover:text-[#E5B800] transition">Privacy</button>
                <span className="w-0.5 h-0.5 bg-white/30 rounded-full"></span>
                <button className="hover:text-[#E5B800] transition">Terms</button>
                <span className="w-0.5 h-0.5 bg-white/30 rounded-full"></span>
                <button className="hover:text-[#E5B800] transition">Support</button>
              </div>
              <p className="text-center text-[9px] text-white/40 mt-4 tracking-[0.2em] uppercase">© 2026 Patriotic League of Uganda</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes kenBurns { 0% { transform: scale(1) translate(0, 0); } 100% { transform: scale(1.15) translate(-2%, -1%); } }
      `}</style>
    </div>
  );
}

