import { useState, useEffect, useRef } from "react";
import { api , apiFetch} from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth, requestReset, confirmReset } from "../lib/auth";
import UgandaLocationSelect, { type UgandaLocation } from "../components/UgandaLocationSelect";
import DiasporaLocationSelect, { type DiasporaLocation } from "../components/DiasporaLocationSelect";
import { LogIn, Loader2, Eye, EyeOff, User, Lock, Mail, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";

const Y = "#FFD400";
const R = "#E60012";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const BG = "#F7F7F7";
const SURF = "#FFFFFF";

export default function Splash() {
  const navigate = useNavigate();
  const login = useAuth((s: any) => s.login);
  const verifyMfa = useAuth((s: any) => s.verifyMfa);

  // Splash animation state
  const [showSplash, setShowSplash] = useState(true);
  const [exiting, setExiting] = useState(false);

  // Auth state
  const [view, setView] = useState<"login"|"mfa"|"forgot"|"reset"|"register"|"success">("login");
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState<{[k:string]:string}>({});
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPin, setRegPin] = useState("");
  const [regShowPin, setRegShowPin] = useState(false);
  const [regSex, setRegSex] = useState<"MALE"|"FEMALE"|"">("");
  const [regAge, setRegAge] = useState("");
  const [regPathway, setRegPathway] = useState<"UGANDA"|"DIASPORA">("UGANDA");
  const [regLocationObj, setRegLocationObj] = useState<UgandaLocation>({ region: "", district: "", county: "", subCounty: "", parish: "", village: "" });
  const [regDiaspora, setRegDiaspora] = useState<DiasporaLocation>({ countryCode: "", city: "", regionState: "", postalCode: "", streetAddress: "", originDistrict: "", emergencyName: "", emergencyPhone: "" });
  const [regConsent, setRegConsent] = useState(false);
  const [regSuccessPc, setRegSuccessPc] = useState("");

  const [mfaToken, setMfaToken] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPin, setNewPin] = useState("");
  const [showNewPin, setShowNewPin] = useState(false);

  const firstRef = useRef<HTMLInputElement>(null);
  const mfaRef = useRef<HTMLInputElement>(null);

  // --- Splash timer ---
  useEffect(() => {
    if (sessionStorage.getItem("plu_splash_seen")) {
      setShowSplash(false);
      return;
    }
    const t = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem("plu_splash_seen", "1");
      }, 600);
    }, 3500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (view === "login") firstRef.current?.focus();
    if (view === "mfa") mfaRef.current?.focus();
  }, [view]);

  function explainError(err: any): string {
    const status = err?.response?.status;
    const msg = err?.response?.data?.error || err?.response?.data?.message;
    if (msg) return msg;
    if (!err?.response || err?.code === "ERR_NETWORK") return "Network error.";
    if (status === 429) return "Too many attempts.";
    if (status === 401) return "Invalid credentials.";
    return "Something went wrong.";
  }

  async function submitLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess("");
    const fe: {[k:string]:string} = {};
    if (!identifier.trim()) fe.identifier = "Enter your phone or PC number";
    if (!pin) fe.pin = "Enter your PIN";
    else if (!/^\d{6}$/.test(pin)) fe.pin = "PIN must be 6 digits";
    setFieldError(fe);
    if (Object.keys(fe).length) return;

    setBusy(true);
    try {
      let finalId = identifier.trim();
      if (/^\d+$/.test(finalId.replace(/\s/g, "")) && !finalId.startsWith("+")) finalId = "+256" + finalId.replace(/\s/g, "");
      const r = await login(finalId, pin, rememberMe);
      if (r.mfaRequired) { setMfaToken(r.mfaToken!); setView("mfa"); }
      else {
        if (r.member?.isAdmin) navigate("/admin");
        else navigate("/dashboard");
      }
    } catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitMfa(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const r = await verifyMfa(mfaToken, mfaCode, rememberMe);
      if (r.member?.isAdmin) navigate("/admin");
      else navigate("/dashboard");
    } catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitForgot(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try { await requestReset(identifier); setSuccess("Reset code sent."); setView("reset"); }
    catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitReset(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try { await confirmReset(resetToken, newPin); setSuccess("PIN updated."); setView("login"); setNewPin(""); setResetToken(""); }
    catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess("");
    const fe: {[k:string]:string} = {};
    if (!regName.trim()) fe.regName = "Enter your full name";
    if (!regPhone.trim()) fe.regPhone = "Enter your phone number";
    if (!regPin || !/^\d{6}$/.test(regPin)) fe.regPin = "PIN must be 6 digits";
    if (!regSex) fe.regSex = "Select your sex";
    if (!regAge || Number(regAge) < 16) fe.regAge = "You must be 16 or older";
    if (regPathway === "UGANDA" && !regLocationObj.district) fe.regLocation = "District is required";
    if (!regConsent) fe.regConsent = "Please accept Terms and Privacy";
    
    setFieldError(fe);
    if (Object.keys(fe).length) return;
    setBusy(true);
    try {
      let phone = regPhone.trim();
      if (!phone.startsWith("+")) phone = "+256" + phone.replace(/\s/g, "");
      const fd = new FormData();
      fd.append("name", regName.trim());
      fd.append("phone", phone);
      fd.append("pin", regPin);
      fd.append("pathway", regPathway);
      if (regLocationObj.region) fd.append("region", regLocationObj.region);
      if (regLocationObj.county) fd.append("county", regLocationObj.county);
      if (regLocationObj.parish) fd.append("parish", regLocationObj.parish);
      if (regLocationObj.district) fd.append("location", regLocationObj.district);
      if (regLocationObj.subCounty) fd.append("subCounty", regLocationObj.subCounty);
      if (regLocationObj.village) fd.append("village", regLocationObj.village);
      if (regDiaspora.countryCode) fd.append("country", regDiaspora.countryCode);
      if (regDiaspora.city) fd.append("location", regDiaspora.city);
      if (regSex) fd.append("sex", regSex);
      fd.append("age", String(Number(regAge)));
      fd.append("consent", "true");
      
      const r = await apiFetch("/auth/register", { method: "POST", body: fd });
      const body = await r.json();
      if (!r.ok) throw { response: { status: r.status, data: body } };
      if (body.token) {
        localStorage.setItem("plu_token", body.token);
        localStorage.setItem("plu_member", JSON.stringify(body.member));
        setRegSuccessPc(body.member?.pcNumber || "");
      }
      setView("success");
    } catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  const inputStyle = (err?: string) => ({
    background: BG,
    border: `1.5px solid ${err ? R : BORDER}`,
    color: INK,
  });

  // --- SPLASH SCREEN RENDER ---
  if (showSplash) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFD400] overflow-hidden">
        <div className={`transition-all duration-700 transform ${exiting ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
           <div className="relative w-[280px] aspect-[382/523] flex flex-col items-center">
              <img src="/splash/layers/ribbon.png" alt="" className="absolute top-[5%] w-[80%] animate-wipe" />
              <img src="/splash/layers/lion.png" alt="" className="absolute top-[22%] w-[70%] animate-lion" />
              <img src="/splash/layers/line1.png" alt="" className="absolute top-[58%] w-[85%] animate-up-1" />
              <img src="/splash/layers/line2.png" alt="" className="absolute top-[70%] w-[70%] animate-up-2" />
              <img src="/splash/layers/line3.png" alt="" className="absolute top-[85%] w-[60%] animate-up-3" />
           </div>
        </div>
        <style>{`
          @keyframes wipe { 0% { clip-path: inset(0 100% 0 0); } 100% { clip-path: inset(0 0 0 0); } }
          @keyframes lionIn { 0% { clip-path: inset(100% 0 0); transform: translateY(10px); } 100% { clip-path: inset(0 0 0 0); transform: translateY(0); } }
          @keyframes slideUp { 0% { transform: translateY(100%); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
          .animate-wipe { animation: wipe 0.8s ease-out 0.2s both; }
          .animate-lion { animation: lionIn 1.2s ease-out 0.6s both; }
          .animate-up-1 { animation: slideUp 0.8s ease-out 1.5s both; }
          .animate-up-2 { animation: slideUp 0.8s ease-out 1.8s both; }
          .animate-up-3 { animation: slideUp 0.8s ease-out 2.1s both; }
        `}</style>
      </div>
    );
  }

  // --- MAIN LOGIN RENDER ---
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-hidden" style={{ background: BG, fontFamily: "Inter, system-ui, sans-serif" }}>
      
      {/* Animated background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F7F7F7]/90 z-10" />
        <style>{`
          @keyframes kenBurns { 0% { transform: scale(1) translate(0, 0); } 100% { transform: scale(1.08) translate(0, -1%); } }
          .animate-ken-burns { animation: kenBurns 30s ease-out infinite alternate; }
        `}</style>
        <img src="/splash/mk-portrait.jpg" alt="" className="w-full h-full object-cover object-top animate-ken-burns" />
      </div>

      {/* Header (Top Left Logo) */}
      <header className="relative z-10 w-full max-w-md mx-auto flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2.5">
          <img src="/plu-logo-circle.png" alt="PLU" className="w-10 h-10 rounded-full object-cover shadow border-2 border-white/30" />
          <div>
            <p className="text-[11px] font-black tracking-wider uppercase leading-none drop-shadow-md text-white">PLU Mobi</p>
            <p className="text-[10px] mt-0.5 drop-shadow-md text-white/80">v3.0 Secure</p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 w-full max-w-md mx-auto px-5 pt-[30vh] pb-8 flex flex-col justify-start">
        <div style={{ background: SURF, borderColor: BORDER }} className="border rounded-3xl p-6 shadow-2xl">
          {error && (
            <div className="mb-4 p-3 rounded-xl text-xs font-medium flex items-start gap-2.5" style={{ background: "#FEE2E2", border: "1px solid #FCA5A5", color: "#991B1B" }}>
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" /><span>{error}</span>
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 rounded-xl text-xs font-medium flex items-start gap-2.5" style={{ background: "#DCFCE7", border: "1px solid #86EFAC", color: "#166534" }}>
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /><span>{success}</span>
            </div>
          )}

          {view === "login" && (
            <form onSubmit={submitLogin} className="space-y-4">
              
              <div className="flex justify-center mb-4">
                <img src="/plu-logo-circle.png" alt="PLU Logo" className="w-16 h-16 rounded-full object-cover shadow-sm bg-white" />
              </div>

              <div className="text-center mb-6">
                <h1 style={{ color: INK }} className="text-2xl font-black tracking-tight">Welcome back</h1>
                <p style={{ color: MUTE }} className="text-[13px] mt-1.5">Sign in to PLU Mobi</p>
              </div>
              
              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Phone or PC Number</label>
                <input type="text" value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="e.g. 0779… or PC-001"
                  className="w-full h-14 px-4 rounded-xl text-[15px] outline-none transition-all" style={inputStyle(fieldError.identifier)} />
                {fieldError.identifier && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.identifier}</p>}
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest">6-Digit PIN</label>
                  <button type="button" onClick={() => setView("forgot")} className="text-[11px] font-bold" style={{ color: INK }}>Forgot PIN?</button>
                </div>
                <div className="relative">
                  <input type={showPin ? "text" : "password"} inputMode="numeric" maxLength={6} value={pin}
                    onChange={e => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="••••••"
                    className="w-full h-14 px-4 pr-12 rounded-xl font-mono tracking-[0.3em] text-lg outline-none" style={inputStyle(fieldError.pin)} />
                  <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1" style={{ color: MUTE }}>
                    {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldError.pin && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.pin}</p>}
              </div>
              <label className="flex items-center gap-2 cursor-pointer select-none w-fit">
                <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500" />
                <span className="text-[12px]" style={{ color: MUTE }}>Keep me signed in</span>
              </label>
              <button type="submit" disabled={busy} style={{ background: Y, color: INK }}
                className="w-full h-14 mt-1 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
                {busy ? "Signing in…" : "Sign In"}
              </button>
              <div className="text-center pt-3 mt-1 border-t" style={{ borderColor: BORDER }}>
                <p className="text-[13px]" style={{ color: MUTE }}>
                  New to PLU? <button type="button" onClick={() => setView("register")} className="font-bold" style={{ color: INK }}>Create account →</button>
                </p>
              </div>
            </form>
          )}

          {view === "register" && (
            <form onSubmit={submitRegister} className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 style={{ color: INK }} className="text-xl font-black">Create Account</h2>
                <button type="button" onClick={() => setView("login")} className="text-xs flex items-center gap-2" style={{ color: MUTE }}>
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              </div>
              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Full Name</label>
                <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Your full name"
                  className="w-full h-14 px-4 rounded-xl text-sm outline-none" style={inputStyle(fieldError.regName)} />
                {fieldError.regName && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regName}</p>}
              </div>
              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Phone Number</label>
                <input type="tel" value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder="+256 779 100 099"
                  className="w-full h-14 px-4 rounded-xl text-sm outline-none" style={inputStyle(fieldError.regPhone)} />
                {fieldError.regPhone && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regPhone}</p>}
              </div>
              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">6-Digit PIN</label>
                <input type={regShowPin ? "text" : "password"} inputMode="numeric" maxLength={6} value={regPin}
                  onChange={e => setRegPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Choose a 6-digit PIN"
                  className="w-full h-14 px-4 rounded-xl font-mono tracking-widest outline-none" style={inputStyle(fieldError.regPin)} />
                {fieldError.regPin && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regPin}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Sex</label>
                  <select value={regSex} onChange={e => setRegSex(e.target.value as "MALE"|"FEMALE"|"")}
                    className="w-full h-14 px-3 rounded-xl text-sm outline-none" style={inputStyle(fieldError.regSex)}>
                    <option value="">Select</option><option value="MALE">Male</option><option value="FEMALE">Female</option>
                  </select>
                </div>
                <div>
                  <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Age</label>
                  <input type="number" value={regAge} onChange={e => setRegAge(e.target.value)} placeholder="18"
                    className="w-full h-14 px-4 rounded-xl text-sm outline-none" style={inputStyle(fieldError.regAge)} />
                </div>
              </div>
              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Pathway</label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl" style={{ background: BG, border: `1.5px solid ${BORDER}` }}>
                  <button type="button" onClick={() => setRegPathway("UGANDA")} className="py-2.5 rounded-lg text-sm font-bold transition-all"
                    style={{ background: regPathway === "UGANDA" ? Y : "transparent", color: INK }}>Uganda</button>
                  <button type="button" onClick={() => setRegPathway("DIASPORA")} className="py-2.5 rounded-lg text-sm font-bold transition-all"
                    style={{ background: regPathway === "DIASPORA" ? Y : "transparent", color: INK }}>Diaspora</button>
                </div>
              </div>
              {regPathway === "UGANDA" ? (
                <UgandaLocationSelect value={regLocationObj} onChange={setRegLocationObj} errors={{}} />
              ) : (
                <DiasporaLocationSelect value={regDiaspora} onChange={setRegDiaspora} />
              )}
              <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                <input type="checkbox" checked={regConsent} onChange={e => setRegConsent(e.target.checked)} className="w-5 h-5 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500 mt-0.5" />
                <span className="text-[13px] leading-snug" style={{ color: MUTE }}>I agree to the Terms and Privacy Policy</span>
              </label>
              {fieldError.regConsent && <p className="text-[11px]" style={{ color: R }}>{fieldError.regConsent}</p>}
              <button type="submit" disabled={busy} style={{ background: Y, color: INK }}
                className="w-full h-14 mt-2 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <User className="w-5 h-5" />}
                {busy ? "Creating…" : "Create Account"}
              </button>
            </form>
          )}

          {view === "success" && (
            <div className="space-y-4 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4" style={{ background: "#DCFCE7" }}>
                <CheckCircle2 className="w-10 h-10" style={{ color: "#16A34A" }} />
              </div>
              <h2 style={{ color: INK }} className="text-2xl font-black mb-1">Account Created</h2>
              <p className="text-sm" style={{ color: MUTE }}>Welcome to PLU Mobi</p>
              {regSuccessPc && (
                <div className="p-5 rounded-xl mt-4" style={{ background: "#FFF8E1", border: `1.5px solid ${Y}` }}>
                  <p className="text-[10px] uppercase tracking-widest font-bold mb-1" style={{ color: "#7A6300" }}>Your PC Number</p>
                  <p className="text-3xl font-black font-mono tracking-wider" style={{ color: INK }}>{regSuccessPc}</p>
                </div>
              )}
              <button type="button" onClick={() => navigate("/dashboard")} style={{ background: Y, color: INK }}
                className="w-full h-14 mt-6 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 transition-all shadow-md">
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {view === "mfa" && (
            <form onSubmit={submitMfa} className="space-y-4">
              <input ref={mfaRef} type="text" inputMode="numeric" maxLength={8} value={mfaCode}
                onChange={e => setMfaCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8))}
                placeholder="000000" className="w-full h-14 px-4 rounded-xl text-center tracking-[0.5em] font-mono text-xl outline-none" style={inputStyle()} required />
              <button type="submit" disabled={busy || mfaCode.length < 6} style={{ background: Y, color: INK }}
                className="w-full h-14 font-black rounded-xl flex items-center justify-center gap-2 hover:brightness-95 disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />} Verify
              </button>
              <button type="button" onClick={() => setView("login")} className="w-full text-xs flex items-center justify-center gap-2 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}

          {view === "forgot" && (
            <form onSubmit={submitForgot} className="space-y-4">
              <input type="text" value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="Phone or email"
                className="w-full h-14 px-4 rounded-xl text-[15px] outline-none" style={inputStyle()} required />
              <button type="submit" disabled={busy} style={{ background: Y, color: INK }}
                className="w-full h-14 font-black rounded-xl flex items-center justify-center gap-2 hover:brightness-95 disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />} Send Reset Code
              </button>
              <button type="button" onClick={() => setView("login")} className="w-full text-xs flex items-center justify-center gap-2 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}

          {view === "reset" && (
            <form onSubmit={submitReset} className="space-y-4">
              <input type="text" value={resetToken} onChange={e => setResetToken(e.target.value.trim())} placeholder="Reset code"
                className="w-full h-12 px-4 rounded-xl text-sm outline-none" style={inputStyle()} required />
              <input type={showNewPin ? "text" : "password"} inputMode="numeric" maxLength={6} value={newPin}
                onChange={e => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="New 6-digit PIN"
                className="w-full h-14 px-4 rounded-xl font-mono tracking-widest text-lg outline-none" style={inputStyle()} required />
              <button type="submit" disabled={busy || newPin.length !== 6 || !resetToken} style={{ background: Y, color: INK }}
                className="w-full h-14 font-black rounded-xl flex items-center justify-center gap-2 hover:brightness-95 disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />} Set New PIN
              </button>
              <button type="button" onClick={() => setView("login")} className="w-full text-xs flex items-center justify-center gap-2 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}
        </div>
        <p className="text-center text-[10px] mt-6 tracking-wider uppercase font-medium text-white drop-shadow-md">
          2026 Patriotic League of Uganda
        </p>
      </main>
    </div>
  );
}


