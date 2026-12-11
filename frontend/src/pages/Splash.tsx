import { useState, useEffect, useRef } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth, requestReset, confirmReset } from "../lib/auth";
import { useTranslation } from "react-i18next";
import UgandaLocationSelect, { type UgandaLocation } from "../components/UgandaLocationSelect";
import DiasporaLocationSelect, { type DiasporaLocation } from "../components/DiasporaLocationSelect";
import {
  LogIn, Loader2, Eye, EyeOff, ShieldCheck, User, Lock, Mail,
  ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Globe, ChevronDown, X,
} from "lucide-react";

const Y = "#FFD400";
const R = "#E60012";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const BG = "#F7F7F7";
const SURF = "#FFFFFF";

const COUNTRY_CODES = [
  { code: "+256", label: "UG +256" },
  { code: "+254", label: "KE +254" },
  { code: "+255", label: "TZ +255" },
  { code: "+250", label: "RW +250" },
  { code: "+211", label: "SS +211" },
  { code: "+44",  label: "UK +44"  },
  { code: "+1",   label: "US +1"   },
];

export default function Splash() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuth((s: any) => s.login);
  const verifyMfa = useAuth((s: any) => s.verifyMfa);

  const [view, setView] = useState<"login"|"mfa"|"forgot"|"reset"|"register"|"success">("login");
  const [modal, setModal] = useState<null|"privacy"|"terms"|"support">(null);
  const [identifier, setIdentifier] = useState("");
  const [countryCode, setCountryCode] = useState("+256");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [fieldError, setFieldError] = useState<{[k:string]:string}>({});
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPin, setRegPin] = useState("");
  const [regShowPin, setRegShowPin] = useState(false);
  const [regSex, setRegSex] = useState<"MALE"|"FEMALE"|"">("");
  const [regAge, setRegAge] = useState("");
  const [regPathway, setRegPathway] = useState<"UGANDA"|"DIASPORA">("UGANDA");
  const [regLocationObj, setRegLocationObj] = useState<UgandaLocation>({ region: "", district: "", county: "", subCounty: "", parish: "", village: "" });
  const [regLocation, setRegLocation] = useState("");
  const [regSubCounty, setRegSubCounty] = useState("");
  const [regVillage, setRegVillage] = useState("");
  const [regCountry, setRegCountry] = useState("");
  const [regDiaspora, setRegDiaspora] = useState<DiasporaLocation>({ countryCode: "", city: "", regionState: "", postalCode: "", streetAddress: "", originDistrict: "", emergencyName: "", emergencyPhone: "" });
  const [regIdentity, setRegIdentity] = useState("");
  const [regPhoto, setRegPhoto] = useState<File|null>(null);
  const [regPhotoPreview, setRegPhotoPreview] = useState<string>("");
  const [regPhotoError, setRegPhotoError] = useState<string>("");
  const [regConsent, setRegConsent] = useState(false);
  const [regSuccessPc, setRegSuccessPc] = useState("");

  const [mfaToken, setMfaToken] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPin, setNewPin] = useState("");
  const [showNewPin, setShowNewPin] = useState(false);

  const firstRef = useRef<HTMLInputElement>(null);
  const mfaRef = useRef<HTMLInputElement>(null);
  const filePickerRef = useRef<HTMLInputElement>(null);
  const selfieRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (view === "login") firstRef.current?.focus();
    if (view === "mfa") mfaRef.current?.focus();
  }, [view]);

  function explainError(err: any): string {
    const status = err?.response?.status;
    const msg = err?.response?.data?.error || err?.response?.data?.message;
    if (msg) return msg;
    if (!err?.response || err?.code === "ERR_NETWORK") return t("auth.errors.network");
    if (status === 429) return t("auth.errors.rateLimit");
    if (status === 401) return t("auth.errors.invalidCredentials");
    return "Something went wrong (" + (status || "network") + ").";
  }

  function validateLogin(): boolean {
    const fe: {[k:string]:string} = {};
    if (!identifier.trim()) fe.identifier = t("auth.errors.identifierRequired");
    else if (identifier.includes("@") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) fe.identifier = t("auth.errors.invalidEmail");
    else if (/^\+?\d+$/.test(identifier.replace(/\s/g, "")) && identifier.replace(/\D/g, "").length < 9) fe.identifier = t("auth.errors.phoneTooShort");
    if (!pin) fe.pin = t("auth.errors.pinRequired");
    else if (!/^\d{6}$/.test(pin)) fe.pin = t("auth.errors.pinFormat");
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
      if (/^\d+$/.test(finalId.replace(/\s/g, "")) && !finalId.startsWith("+")) finalId = countryCode + finalId.replace(/\s/g, "");
      const r = await login(finalId, pin, rememberMe);
      if (r.mfaRequired) { setMfaToken(r.mfaToken!); setView("mfa"); }
      else routeAfterLogin(r.member);
    } catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitMfa(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try { const r = await verifyMfa(mfaToken, mfaCode, rememberMe); routeAfterLogin(r.member); }
    catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  function routeAfterLogin(member: any) {
    if (member?.isAdmin) navigate("/admin");
    else if (member?.isReviewer) navigate("/review");
    else navigate("/dashboard");
  }

  async function submitForgot(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try { await requestReset(identifier); setSuccess("If that account exists, a reset code was sent. Check your email."); setView("reset"); }
    catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  async function submitReset(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess(""); setBusy(true);
    try { await confirmReset(resetToken, newPin); setSuccess("PIN updated. Sign in with your new PIN."); setView("login"); setNewPin(""); setResetToken(""); }
    catch (err: any) { setError(explainError(err)); }
    finally { setBusy(false); }
  }

  function PolicyModal() {
    if (!modal) return null;
    const content = {
      privacy: { title: "Privacy Policy", body: "The Patriotic League of Uganda (PLU) collects your name, phone, email, and location to maintain the membership register. Your data is stored securely and used only for membership verification, communication, and official PLU activities. You may request access, correction, or deletion of your data at any time by emailing support@plu-mobi.test. We do not sell or share your data with third parties." },
      terms:   { title: "Terms of Service", body: "By joining PLU Mobi you agree to: (1) provide accurate information; (2) maintain the confidentiality of your 6-digit PIN; (3) use the platform only for legitimate PLU activities; (4) not impersonate other members, officers, or staff; (5) comply with all applicable Ugandan laws. PLU reserves the right to suspend or revoke membership for violations." },
      support: { title: "Support", body: "For help with registration, PIN reset, or membership verification:\n\nEmail: support@plu-mobi.test\nHours: Mon-Fri, 08:00-18:00 EAT\nEmergency: Contact your District Patriotic Officer" },
    }[modal];
    return (
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title"
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 p-4"
        onClick={() => setModal(null)}>
        <div onClick={e => e.stopPropagation()}
          style={{ background: SURF, borderColor: BORDER }}
          className="border rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl">
          <div style={{ background: SURF, borderColor: BORDER }} className="sticky top-0 border-b px-5 py-3 flex items-center justify-between">
            <h2 id="modal-title" style={{ color: INK }} className="text-base font-bold">{content.title}</h2>
            <button aria-label="Close" onClick={() => setModal(null)} className="p-2 rounded-lg hover:bg-black/5">
              <X className="w-4 h-4" style={{ color: MUTE }} />
            </button>
          </div>
          <p style={{ color: MUTE }} className="px-5 py-4 text-sm leading-relaxed whitespace-pre-line">{content.body}</p>
          <div style={{ borderColor: BORDER }} className="px-5 py-3 border-t">
            <button onClick={() => setModal(null)}
              style={{ background: Y, color: INK }}
              className="w-full py-2.5 font-bold text-sm rounded-lg hover:brightness-95 transition min-h-[44px]">
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  function handlePhotoFile(file: File|null) {
    setRegPhotoError("");
    if (!file) { setRegPhoto(null); setRegPhotoPreview(""); return; }
    if (file.size > 2 * 1024 * 1024) { setRegPhotoError("Photo must be under 2MB"); return; }
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowed.includes(file.type.toLowerCase())) { setRegPhotoError("Only JPG, PNG, or WEBP allowed"); return; }
    setRegPhoto(file);
    const reader = new FileReader();
    reader.onload = () => setRegPhotoPreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setRegPhoto(null); setRegPhotoPreview(""); setRegPhotoError("");
    if (filePickerRef.current) filePickerRef.current.value = "";
    if (selfieRef.current) selfieRef.current.value = "";
  }

  async function submitRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setSuccess("");
    const fe: {[k:string]:string} = {};
    if (!regName.trim() || regName.trim().length < 2) fe.regName = "Enter your full name";
    else if (regName.trim().length > 80) fe.regName = "Name is too long";
    const phoneDigits = regPhone.replace(/\D/g, "");
    if (!regPhone.trim()) fe.regPhone = "Enter your phone number";
    else if (phoneDigits.length < 9) fe.regPhone = "Phone must be at least 9 digits";
    else if (phoneDigits.length > 12) fe.regPhone = "Phone is too long";
    if (!regPin || !/^\d{6}$/.test(regPin)) fe.regPin = "PIN must be exactly 6 digits";
    if (!regSex) fe.regSex = "Select your sex";
    if (!regAge || Number(regAge) < 16) fe.regAge = "You must be 16 or older";
    if (regPathway === "UGANDA") {
      if (!regLocation.trim()) fe.regLocation = "District is required";
      if (!regSubCounty.trim()) fe.regSubCounty = "Sub-county is required";
      if (!regVillage.trim()) fe.regVillage = "Village is required";
    }
    if (regPathway === "DIASPORA" && !regCountry.trim()) fe.regCountry = "Country required";
    if (regIdentity && regIdentity.trim() !== "") {
      if (regIdentity.length > 14) fe.regIdentity = "ID number is too long (max 14)";
      const normalized = regIdentity.trim().toUpperCase();
      const ninRegex = /^[A-Z]{2}\d{8,11}[A-Z0-9]{1,3}$/;
      const passportRegex = /^(?=.*\d)[A-Z0-9-]{6,20}$/;
      if (!ninRegex.test(normalized) && !passportRegex.test(normalized)) fe.regIdentity = "Enter a valid NIN or passport number";
    }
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
      if (regEmail.trim()) fd.append("email", regEmail.trim());
      fd.append("pin", regPin);
      fd.append("pathway", regPathway);
      if (regLocationObj.region) fd.append("region", regLocationObj.region);
      if (regLocationObj.county) fd.append("county", regLocationObj.county);
      if (regLocationObj.parish) fd.append("parish", regLocationObj.parish);
      if (regLocation.trim()) fd.append("location", regLocationObj.district);
      if (regLocationObj.subCounty.trim()) fd.append("subCounty", regLocationObj.subCounty.trim());
      if (regLocationObj.village.trim()) fd.append("village", regLocationObj.village.trim());
      if (regDiaspora.countryCode) fd.append("country", regDiaspora.countryCode);
      if (regDiaspora.city) fd.append("location", regDiaspora.city);
      if (regDiaspora.regionState) fd.append("regionState", regDiaspora.regionState);
      if (regDiaspora.postalCode) fd.append("postalCode", regDiaspora.postalCode);
      if (regDiaspora.streetAddress) fd.append("streetAddress", regDiaspora.streetAddress);
      if (regDiaspora.originDistrict) fd.append("originDistrict", regDiaspora.originDistrict);
      if (regDiaspora.emergencyName) fd.append("emergencyName", regDiaspora.emergencyName);
      if (regDiaspora.emergencyPhone) fd.append("emergencyPhone", regDiaspora.emergencyPhone);
      if (regSex) fd.append("sex", regSex);
      fd.append("age", String(Number(regAge)));
      if (regIdentity.trim()) fd.append("identityNumber", regIdentity.trim());
      fd.append("consent", "true");
      if (regPhoto) fd.append("photo", regPhoto);
      const r = await fetch(api("/auth/register"), { method: "POST", body: fd });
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

  const inputCls = (err?: string) =>
    `w-full h-14 pl-12 pr-4 rounded-xl text-[15px] outline-none transition-all ${err ? "" : ""}`;

  const inputStyle = (err?: string) => ({
    background: BG,
    border: `1.5px solid ${err ? R : BORDER}`,
    color: INK,
  });

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: BG, fontFamily: "Inter, system-ui, sans-serif" }}>
      <header className="w-full max-w-md mx-auto flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2.5">
          <div style={{ background: Y }} className="w-9 h-9 rounded-full flex items-center justify-center shadow">
            <span style={{ color: INK }} className="text-[10px] font-black tracking-tight">PLU</span>
          </div>
          <div>
            <p style={{ color: INK }} className="text-[11px] font-black tracking-wider uppercase leading-none">PLU Mobi</p>
            <p style={{ color: MUTE }} className="text-[10px] mt-0.5">v3.0 Secure</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1" style={{ background: "#E8F8EC", border: "1px solid #B6E8C2" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#22C55E" }} />
          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#0B7A33" }}>Online</span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-5 pb-8 flex flex-col justify-center">
        <div style={{ background: SURF, borderColor: BORDER }} className="border rounded-3xl p-6 shadow-xl">

          {(view === "login" || view === "mfa" || view === "forgot" || view === "reset") && (
            <div className="text-center mb-6">
              <div style={{ background: Y }} className="inline-flex w-14 h-14 rounded-full items-center justify-center shadow mb-3">
                <ShieldCheck className="w-7 h-7" style={{ color: INK }} />
              </div>
              <h1 style={{ color: INK }} className="text-2xl font-black tracking-tight">
                {view === "login" && "Welcome back"}
                {view === "mfa" && "Two-factor check"}
                {view === "forgot" && "Reset your PIN"}
                {view === "reset" && "Enter reset code"}
              </h1>
              <p style={{ color: MUTE }} className="text-[13px] mt-1.5">
                {view === "login" && "Sign in to PLU Mobi"}
                {view === "mfa" && "Enter the 6-digit code from your authenticator app."}
                {view === "forgot" && "Enter your phone or email and we'll send a reset code."}
                {view === "reset" && "Paste the code from your email, then choose a new 6-digit PIN."}
              </p>
            </div>
          )}

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-xl text-xs font-medium flex items-start gap-2.5" style={{ background: "#FEE2E2", border: "1px solid #FCA5A5", color: "#991B1B" }}>
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div role="status" className="mb-4 p-3 rounded-xl text-xs font-medium flex items-start gap-2.5" style={{ background: "#DCFCE7", border: "1px solid #86EFAC", color: "#166534" }}>
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {view === "login" && (
            <form onSubmit={submitLogin} className="space-y-4" noValidate>
              <div>
                <label htmlFor="identifier" style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Phone or PC Number</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none" style={{ color: MUTE }} />
                  <input id="identifier" ref={firstRef} type="text" inputMode="email"
                    autoComplete="username" autoCapitalize="none" spellCheck={false}
                    value={identifier}
                    onChange={e => { setIdentifier(e.target.value); setFieldError(f => ({ ...f, identifier: "" })); }}
                    placeholder="e.g. 0779… or PC-001"
                    className="w-full h-14 pl-12 pr-10 rounded-xl text-[15px] outline-none transition-all"
                    style={{ background: BG, border: `1.5px solid ${fieldError.identifier ? R : BORDER}`, color: INK }} />
                  {identifier && (
                    <button type="button" onClick={() => setIdentifier("")} aria-label="Clear" className="absolute right-3 top-1/2 -translate-y-1/2 p-1" style={{ color: MUTE }}>
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {fieldError.identifier && <p className="text-[11px] mt-1.5 font-medium" style={{ color: R }}>{fieldError.identifier}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="pin" style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest">6-Digit PIN</label>
                  <button type="button" onClick={() => { setView("forgot"); setError(""); setSuccess(""); setFieldError({}); }} className="text-[11px] font-bold hover:opacity-70" style={{ color: INK }}>Forgot PIN?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none" style={{ color: MUTE }} />
                  <input id="pin" type={showPin ? "text" : "password"} inputMode="numeric"
                    autoComplete="current-password" maxLength={6}
                    value={pin}
                    onChange={e => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setFieldError(f => ({ ...f, pin: "" })); }}
                    placeholder="••••••"
                    className="w-full h-14 pl-12 pr-12 rounded-xl font-mono tracking-[0.3em] text-lg outline-none transition-all"
                    style={{ background: BG, border: `1.5px solid ${fieldError.pin ? R : BORDER}`, color: INK }} />
                  <button type="button" onClick={() => setShowPin(!showPin)} aria-label={showPin ? "Hide PIN" : "Show PIN"} className="absolute right-4 top-1/2 -translate-y-1/2 p-1" style={{ color: MUTE }}>
                    {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldError.pin && <p className="text-[11px] mt-1.5 font-medium" style={{ color: R }}>{fieldError.pin}</p>}
              </div>

              <label className="flex items-center gap-2 cursor-pointer select-none w-fit">
                <div className="relative flex items-center justify-center w-4 h-4 rounded border" style={{ borderColor: BORDER, background: SURF }}>
                  <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                  <div className="w-2 h-2 rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity" style={{ background: INK }} />
                </div>
                <span className="text-[12px]" style={{ color: MUTE }}>Keep me signed in</span>
              </label>

              <button type="submit" disabled={busy}
                style={{ background: Y, color: INK }}
                className="w-full h-14 mt-1 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
                {busy ? "Signing in…" : "Sign In"}
              </button>

              <div className="flex items-center justify-center gap-3 pt-1 flex-wrap">
                <span className="flex items-center gap-1 text-[10px]" style={{ color: MUTE }}><ShieldCheck className="w-3 h-3" /> 256-bit encrypted</span>
                <span className="w-1 h-1 rounded-full" style={{ background: BORDER }} />
                <span className="flex items-center gap-1 text-[10px]" style={{ color: MUTE }}><Globe className="w-3 h-3" /> Official PLU</span>
              </div>

              <div className="text-center pt-3 mt-1 border-t" style={{ borderColor: BORDER }}>
                <p className="text-[13px]" style={{ color: MUTE }}>
                  New to PLU?{" "}
                  <button type="button" onClick={() => { setView("register"); setError(""); setSuccess(""); setFieldError({}); }}
                    className="font-bold hover:opacity-70 inline-flex items-center gap-1" style={{ color: INK }}>
                    Create account <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </p>
              </div>
            </form>
          )}

          {view === "mfa" && (
            <form onSubmit={submitMfa} className="space-y-4" noValidate>
              <input ref={mfaRef} type="text" inputMode="numeric" maxLength={8} value={mfaCode}
                onChange={e => setMfaCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8))}
                placeholder="000000"
                className="w-full h-14 px-4 rounded-xl text-center tracking-[0.5em] font-mono text-xl outline-none"
                style={{ background: BG, border: `1.5px solid ${BORDER}`, color: INK }} required />
              <button type="submit" disabled={busy || mfaCode.length < 6}
                style={{ background: Y, color: INK }}
                className="w-full h-14 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                {busy ? "Verifying…" : "Verify"}
              </button>
              <button type="button" onClick={() => { setView("login"); setMfaCode(""); setMfaToken(""); setError(""); }}
                className="w-full text-xs flex items-center justify-center gap-1 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}

          {view === "forgot" && (
            <form onSubmit={submitForgot} className="space-y-4" noValidate>
              <input type="text" value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="Phone or email" maxLength={50} required
                className="w-full h-14 px-4 rounded-xl text-[15px] outline-none"
                style={{ background: BG, border: `1.5px solid ${BORDER}`, color: INK }} />
              <button type="submit" disabled={busy}
                style={{ background: Y, color: INK }}
                className="w-full h-14 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />}
                {busy ? "Sending…" : "Send Reset Code"}
              </button>
              <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); }}
                className="w-full text-xs flex items-center justify-center gap-1 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}

          {view === "reset" && (
            <form onSubmit={submitReset} className="space-y-4" noValidate>
              <input type="text" value={resetToken} onChange={e => setResetToken(e.target.value.trim())} placeholder="Reset code" required
                className="w-full h-12 px-4 rounded-xl text-sm outline-none"
                style={{ background: BG, border: `1.5px solid ${BORDER}`, color: INK }} />
              <div className="relative">
                <input type={showNewPin ? "text" : "password"} inputMode="numeric" maxLength={6} value={newPin}
                  onChange={e => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="New 6-digit PIN" required
                  className="w-full h-14 px-4 pr-12 rounded-xl font-mono tracking-widest text-lg outline-none"
                  style={{ background: BG, border: `1.5px solid ${BORDER}`, color: INK }} />
                <button type="button" onClick={() => setShowNewPin(!showNewPin)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1" style={{ color: MUTE }}>
                  {showNewPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <button type="submit" disabled={busy || newPin.length !== 6 || !resetToken}
                style={{ background: Y, color: INK }}
                className="w-full h-14 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                {busy ? "Updating…" : "Set New PIN"}
              </button>
              <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); }}
                className="w-full text-xs flex items-center justify-center gap-1 py-2" style={{ color: MUTE }}>
                <ArrowLeft className="w-3 h-3" /> Back to sign in
              </button>
            </form>
          )}

          {view === "register" && (
            <form onSubmit={submitRegister} className="space-y-4" noValidate>
              <div className="flex items-center justify-between mb-2">
                <h2 style={{ color: INK }} className="text-xl font-black">Create Account</h2>
                <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); setFieldError({}); }} className="text-xs flex items-center gap-1" style={{ color: MUTE }}>
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              </div>
              <p className="text-[12px] mb-4" style={{ color: MUTE }}>Join PLU Mobi. Your PC number is issued immediately.</p>

              <div className="flex gap-1.5 mb-4">
                <div className="h-1 flex-1 rounded-full" style={{ background: Y }} />
                <div className="h-1 flex-1 rounded-full" style={{ background: BORDER }} />
                <div className="h-1 flex-1 rounded-full" style={{ background: BORDER }} />
              </div>

              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Full Name</label>
                <input type="text" value={regName} onChange={e => setRegName(e.target.value)} maxLength={80} placeholder="Your full name" required
                  className="w-full h-14 px-4 rounded-xl text-sm outline-none"
                  style={{ background: BG, border: `1.5px solid ${fieldError.regName ? R : BORDER}`, color: INK }} />
                {fieldError.regName && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regName}</p>}
              </div>

              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Phone Number</label>
                <input type="tel" value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder="+256 779 100 099" required
                  className="w-full h-14 px-4 rounded-xl text-sm outline-none"
                  style={{ background: BG, border: `1.5px solid ${fieldError.regPhone ? R : BORDER}`, color: INK }} />
                {fieldError.regPhone && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regPhone}</p>}
              </div>

              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">6-Digit PIN</label>
                <div className="relative">
                  <input type={regShowPin ? "text" : "password"} inputMode="numeric" maxLength={6} value={regPin}
                    onChange={e => setRegPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Choose a 6-digit PIN" required
                    className="w-full h-14 px-4 pr-12 rounded-xl font-mono tracking-widest outline-none"
                    style={{ background: BG, border: `1.5px solid ${fieldError.regPin ? R : BORDER}`, color: INK }} />
                  <button type="button" onClick={() => setRegShowPin(!regShowPin)} className="absolute right-4 top-1/2 -translate-y-1/2 p-1" style={{ color: MUTE }}>
                    {regShowPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldError.regPin && <p className="text-[11px] mt-1.5" style={{ color: R }}>{fieldError.regPin}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Sex</label>
                  <div className="relative">
                    <select value={regSex} onChange={e => setRegSex(e.target.value as "MALE"|"FEMALE"|"")}
                      className="w-full h-14 px-3 rounded-xl text-sm outline-none appearance-none"
                      style={{ background: BG, border: `1.5px solid ${fieldError.regSex ? R : BORDER}`, color: INK }}>
                      <option value="">Select</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: MUTE }} />
                  </div>
                </div>
                <div>
                  <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Age</label>
                  <input type="number" value={regAge} onChange={e => setRegAge(e.target.value)} placeholder="18" min="16" max="120"
                    className="w-full h-14 px-4 rounded-xl text-sm outline-none"
                    style={{ background: BG, border: `1.5px solid ${fieldError.regAge ? R : BORDER}`, color: INK }} />
                </div>
              </div>

              <div>
                <label style={{ color: INK }} className="block text-[11px] font-bold uppercase tracking-widest mb-1.5">Pathway</label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl" style={{ background: BG, border: `1.5px solid ${BORDER}` }}>
                  <button type="button" onClick={() => setRegPathway("UGANDA")}
                    className="py-2.5 rounded-lg text-sm font-bold transition-all"
                    style={{ background: regPathway === "UGANDA" ? Y : "transparent", color: INK }}>Uganda</button>
                  <button type="button" onClick={() => setRegPathway("DIASPORA")}
                    className="py-2.5 rounded-lg text-sm font-bold transition-all"
                    style={{ background: regPathway === "DIASPORA" ? Y : "transparent", color: INK }}>Diaspora</button>
                </div>
              </div>

              {regPathway === "UGANDA" ? (
                <UgandaLocationSelect value={regLocationObj} onChange={setRegLocationObj} errors={{ region: fieldError.regLocation, district: fieldError.regLocation, subCounty: fieldError.regSubCounty, village: fieldError.regVillage }} />
              ) : (
                <DiasporaLocationSelect value={regDiaspora} onChange={setRegDiaspora} />
              )}

              <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 rounded border" style={{ borderColor: BORDER, background: SURF }}>
                  <input type="checkbox" checked={regConsent} onChange={e => setRegConsent(e.target.checked)} className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                  <div className="w-2.5 h-2.5 rounded-sm opacity-0 peer-checked:opacity-100 transition-opacity" style={{ background: INK }} />
                </div>
                <span className="text-[13px] leading-snug" style={{ color: MUTE }}>
                  I agree to the <button type="button" onClick={() => setModal("terms")} className="font-medium underline" style={{ color: INK }}>Terms</button> and <button type="button" onClick={() => setModal("privacy")} className="font-medium underline" style={{ color: INK }}>Privacy Policy</button>
                </span>
              </label>
              {fieldError.regConsent && <p className="text-[11px]" style={{ color: R }}>{fieldError.regConsent}</p>}

              <button type="submit" disabled={busy}
                style={{ background: Y, color: INK }}
                className="w-full h-14 mt-2 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] disabled:opacity-50 transition-all shadow-md">
                {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <User className="w-5 h-5" />}
                {busy ? "Creating…" : "Create Account"}
              </button>
            </form>
          )}

          {view === "success" && (
            <div className="space-y-4">
              <div className="text-center pt-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4" style={{ background: "#DCFCE7" }}>
                  <CheckCircle2 className="w-10 h-10" style={{ color: "#16A34A" }} />
                </div>
                <h2 style={{ color: INK }} className="text-2xl font-black mb-1">Account Created</h2>
                <p className="text-sm" style={{ color: MUTE }}>Welcome to PLU Mobi</p>
              </div>

              {regSuccessPc && (
                <div className="p-5 rounded-xl text-center" style={{ background: "#FFF8E1", border: `1.5px solid ${Y}` }}>
                  <p className="text-[10px] uppercase tracking-widest font-bold mb-1" style={{ color: "#7A6300" }}>Your PC Number</p>
                  <p className="text-3xl font-black font-mono tracking-wider" style={{ color: INK }}>{regSuccessPc}</p>
                  <p className="text-[10px] mt-2" style={{ color: MUTE }}>Save this - it is your permanent member ID</p>
                </div>
              )}

              <div className="rounded-xl p-4" style={{ background: BG, border: `1px solid ${BORDER}` }}>
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: INK }}>What happens next</p>
                <ul className="space-y-3 text-[13px]" style={{ color: MUTE }}>
                  <li className="flex items-start gap-2"><span style={{ color: Y }}>●</span><span>Your ID photo is under review. Approval typically takes up to 24 hours.</span></li>
                  <li className="flex items-start gap-2"><span style={{ color: Y }}>●</span><span>A confirmation email has been sent to your registered address.</span></li>
                  <li className="flex items-start gap-2"><span style={{ color: Y }}>●</span><span>Once approved, your PLU card will be issued.</span></li>
                </ul>
              </div>

              <button type="button" onClick={() => navigate("/dashboard")}
                style={{ background: Y, color: INK }}
                className="w-full h-14 font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:brightness-95 active:scale-[0.98] transition-all shadow-md">
                Continue to Dashboard <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {view === "login" && (
            <div className="mt-6 flex items-center justify-center gap-4 text-[11px] font-medium flex-wrap" style={{ color: MUTE }}>
              <button type="button" onClick={() => setModal("privacy")} className="hover:underline">Privacy</button>
              <span className="w-1 h-1 rounded-full" style={{ background: BORDER }} />
              <button type="button" onClick={() => setModal("terms")} className="hover:underline">Terms</button>
              <span className="w-1 h-1 rounded-full" style={{ background: BORDER }} />
              <button type="button" onClick={() => setModal("support")} className="hover:underline">Support</button>
            </div>
          )}
        </div>

        {view === "login" && (
          <p className="text-center text-[10px] mt-4 tracking-wider uppercase font-medium" style={{ color: "#AAAAAA" }}>
            2026 Patriotic League of Uganda
          </p>
        )}
      </main>

      {PolicyModal()}
    </div>
  );
}
