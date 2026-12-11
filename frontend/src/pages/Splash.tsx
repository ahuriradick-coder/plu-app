import { useState, useEffect, useRef } from "react";
import { api } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import { useAuth, requestReset, confirmReset, register as apiRegister } from "../lib/auth";
import { useTranslation } from "react-i18next";
import UgandaLocationSelect, { type UgandaLocation } from "../components/UgandaLocationSelect";
import DiasporaLocationSelect, { type DiasporaLocation } from "../components/DiasporaLocationSelect";
import {
 LogIn, Loader2, Eye, EyeOff, ShieldCheck, User, Lock, Mail, Phone,
 ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Globe, ChevronDown, X,
} from "lucide-react";

const COUNTRY_CODES = [
 { code: "+256", label: "UG +256" },
 { code: "+254", label: "KE +254" },
 { code: "+255", label: "TZ +255" },
 { code: "+250", label: "RW +250" },
 { code: "+211", label: "SS +211" },
 { code: "+44", label: "UK +44" },
 { code: "+1", label: "US +1" },
];

export default function Splash() {
 const { t } = useTranslation();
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

  // Auto-transition to login form after 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogin(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);
 const [fieldError, setFieldError] = useState<{ [k: string]: string }>({});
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
 const [regPhoto, setRegPhoto] = useState<File | null>(null);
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
 if (sessionStorage.getItem("plu_splash_seen")) { setShowLogin(true); return; }
 const t = setTimeout(() => {
 setExiting(true);
 setTimeout(() => {
 setShowLogin(true);
 sessionStorage.setItem("plu_splash_seen", "1");
 }, 300);
  }, 500);
 return () => clearTimeout(t);
 }, []);

 useEffect(() => {
 if (!showLogin) return;
 if (view === "login") firstRef.current?.focus();
 if (view === "mfa") mfaRef.current?.focus();
 }, [showLogin, view]);

 function explainError(err: any): string {
 const status = err?.response?.status;
 const msg = err?.response?.data?.error || err?.response?.data?.message;
 if (msg) return msg;
 if (!err?.response || err?.code === "ERR_NETWORK")
 return t("auth.errors.network");
 if (status === 429) return t("auth.errors.rateLimit");
 if (status === 401) return t("auth.errors.invalidCredentials");
 return "Something went wrong (" + (status || "network") + ").";
 }

 function validateLogin(): boolean {
 const fe: { [k: string]: string } = {};
 if (!identifier.trim()) fe.identifier = t("auth.errors.identifierRequired");
 else if (identifier.includes("@") &&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier))
 fe.identifier = t("auth.errors.invalidEmail");
 else if (/^\+?\d+$/.test(identifier.replace(/\s/g, "")) && identifier.replace(/\D/g, "").length < 9)
 fe.identifier = t("auth.errors.phoneTooShort");
 if (!pin) fe.pin = t("auth.errors.pinRequired");
 else if (!/^\d{6}$/.test(pin)) fe.pin = t("auth.errors.pinFormat");
 // removed
 setFieldError(fe);
 return Object.keys(fe).length === 0;
 }

 async function submitLogin(e: React.FormEvent) {
 e.preventDefault();
 setError(""); setSuccess("");
 if (!validateLogin()) return;
 setBusy(true);
 try {
 // Build final identifier: if user typed digits only and didn't include +, prepend country code
 let finalId = identifier.trim();
 if (/^\d+$/.test(finalId.replace(/\s/g, "")) &&!finalId.startsWith("+")) {
 finalId = countryCode + finalId.replace(/\s/g, "");
 }
 const r = await login(finalId, pin, rememberMe);
 if (r.mfaRequired) { setMfaToken(r.mfaToken!); setView("mfa"); }
 else routeAfterLogin(r.member);
 } catch (err: any) { setError(explainError(err)); }
 finally { setBusy(false); }
 }

 async function submitMfa(e: React.FormEvent) {
 e.preventDefault();
 setError(""); setBusy(true);
 try {
 const r = await verifyMfa(mfaToken, mfaCode, rememberMe);
 routeAfterLogin(r.member);
 } catch (err: any) { setError(explainError(err)); }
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
 try {
 await requestReset(identifier);
 setSuccess("If that account exists, a reset code was sent. Check your email.");
 setView("reset");
 } catch (err: any) { setError(explainError(err)); }
 finally { setBusy(false); }
 }

 async function submitReset(e: React.FormEvent) {
 e.preventDefault();
 setError(""); setSuccess(""); setBusy(true);
 try {
 await confirmReset(resetToken, newPin);
 setSuccess("PIN updated. Sign in with your new PIN.");
 setView("login");
 setNewPin(""); setResetToken("");
 } catch (err: any) { setError(explainError(err)); }
 finally { setBusy(false); }
 }

 function PolicyModal() {
 if (!modal) return null;
 const content = {
 privacy: {
 title: "Privacy Policy",
 body: "The Patriotic League of Uganda (PLU) collects your name, phone, email, and location to maintain the membership register. Your data is stored securely and used only for membership verification, communication, and official PLU activities. You may request access, correction, or deletion of your data at any time by emailing support@plu-mobi.test. We do not sell or share your data with third parties. This is a prototype system; official PLU privacy policy applies in production.",
 },
 terms: {
 title: "Terms of Service",
 body: "By joining PLU Mobi you agree to: (1) provide accurate information; (2) maintain the confidentiality of your 6-digit PIN; (3) use the platform only for legitimate PLU activities; (4) not impersonate other members, officers, or staff; (5) comply with all applicable Ugandan laws. PLU reserves the right to suspend or revoke membership for violations. This is a prototype system; official PLU terms apply in production.",
 },
 support: {
 title: "Support",
 body: "For help with registration, PIN reset, or membership verification:\n\nEmail: support@plu-mobi.test\nHours: Mon-Fri, 08:00-18:00 EAT\nEmergency: Contact your District Patriotic Officer\n\nFor corruption reports, use the Report Corruption feature in the main menu.\nFor account security issues, use Forgot PIN.",
 },
 }[modal];
 return (
 <div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setModal(null)}>
 <div onClick={e => e.stopPropagation()} className="bg-ink-900 border border-white/20 rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto shadow-2xl">
 <div className="sticky top-0 bg-ink-900 border-b border-white/10 px-5 py-3 flex items-center justify-between">
 <h2 id="modal-title" className="text-base font-bold text-white">{content.title}</h2>
 <button aria-label="Close" onClick={() => setModal(null)} className="p-2 hover:bg-[#16181c] border-[#2f3336] text-white placeholder-[#71767b]">
 <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
 </button>
 </div>
 <p className="px-5 py-4 text-sm text-white/70 leading-relaxed whitespace-pre-line">{content.body}</p>
 <div className="px-5 py-3 border-t border-white/10">
 <button onClick={() => setModal(null)} className="w-full py-2.5 bg-plu-yellow text-ink-900 font-bold text-sm rounded-lg hover:bg-yellow-300 transition min-h-[44px]">Close</button>
 </div>
 </div>
 </div>
);
 }

 function handlePhotoFile(file: File | null) {
 setRegPhotoError("");
 if (!file) { setRegPhoto(null); setRegPhotoPreview(""); return; }
 if (file.size > 2 * 1024 * 1024) {
 setRegPhotoError("Photo must be under 2MB");
 return;
 }
 const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
 if (!allowed.includes(file.type.toLowerCase())) {
 setRegPhotoError("Only JPG, PNG, or WEBP allowed");
 return;
 }
 console.log('HANDLE_PHOTO_FILE_CALLED', file.name, file.size);
 setRegPhoto(file);
 const reader = new FileReader();
 reader.onload = () => setRegPhotoPreview(String(reader.result || ""));
 reader.readAsDataURL(file);
 }

 function removePhoto() {
 setRegPhoto(null);
 setRegPhotoPreview("");
 setRegPhotoError("");
 if (filePickerRef.current) filePickerRef.current.value = "";
 if (selfieRef.current) selfieRef.current.value = "";
 }

 async function submitRegister(e: React.FormEvent) {
 e.preventDefault();
 console.log("SUBMIT_REGISTER_CHECK", { regPhoto, hasPhoto:!!regPhoto });
 setError(""); setSuccess("");
 const fe: { [k: string]: string } = {};
 if (!regName.trim() || regName.trim().length < 2) fe.regName = "Enter your full name";
 else if (regName.trim().length > 80) fe.regName = "Name is too long";
 const phoneDigits = regPhone.replace(/\D/g, "");
 if (!regPhone.trim()) fe.regPhone = "Enter your phone number";
 else if (phoneDigits.length < 9) fe.regPhone = "Phone must be at least 9 digits";
 else if (phoneDigits.length > 12) fe.regPhone = "Phone is too long";
 if (!regPin ||!/^\d{6}$/.test(regPin)) fe.regPin = "PIN must be exactly 6 digits";
 if (!regSex) fe.regSex = "Select your sex";
 if (!regAge || Number(regAge) < 16) fe.regAge = "You must be 16 or older";
 if (regPathway === "UGANDA") {
 if (!regLocation.trim()) fe.regLocation = "District is required";
 if (!regSubCounty.trim()) fe.regSubCounty = "Sub-county is required";
 if (!regVillage.trim()) fe.regVillage = "Village is required";
 }
 if (regPathway === "DIASPORA" &&!regCountry.trim()) fe.regCountry = "Country required";
 if (regIdentity && regIdentity.trim()!== "") {
 if (regIdentity.length > 14) fe.regIdentity = "ID number is too long (max 14)";
 const normalized = regIdentity.trim().toUpperCase();
 const ninRegex = /^[A-Z]{2}\d{8,11}[A-Z0-9]{1,3}$/;
 const passportRegex = /^(?=.*\d)[A-Z0-9-]{6,20}$/;
 if (!ninRegex.test(normalized) &&!passportRegex.test(normalized)) {
 fe.regIdentity = "Enter a valid NIN (e.g. CM91041234567AB) or passport number";
 }
 }
 // Photo check moved to backend server rejects if missing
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

 const r = await fetch(api("/auth/register"), {
 method: "POST",
 body: fd,
 });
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
     return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#050505] font-sans selection:bg-[#FFD400] selection:text-black">
      
      {/* ================= BACKGROUND LAYERS ================= */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 w-full h-full opacity-30" style={{ animation: "kenBurns 40s ease-in-out infinite alternate" }}>
          <img src="/splash/mk-portrait.jpg" alt="" className="w-full h-full object-cover object-top" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,212,0,0.12),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#E60012]/5 via-transparent to-[#FFD400]/5"></div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}></div>
      </div>

      {/* ================= MAIN SCROLLABLE CONTAINER ================= */}
      <div className="relative z-10 flex flex-col min-h-screen overflow-y-auto custom-scrollbar">
        
        {/* ===== HEADER ===== */}
        <header className="flex items-center justify-between px-6 pt-6 pb-2 animate-fade-in-down">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="/plu-logo-96.png" alt="PLU" className="w-10 h-10 rounded-full ring-2 ring-[#FFD400]/50 shadow-[0_0_15px_rgba(255,212,0,0.3)]" />
              <div className="absolute inset-0 rounded-full border-2 border-[#FFD400]/30 animate-ping opacity-20"></div>
            </div>
            <div>
              <p className="text-[11px] font-black text-[#FFD400] tracking-[0.25em] uppercase">PLU Mobi</p>
              <p className="text-[9px] text-white/40 font-medium">v3.0 Secure</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 rounded-full px-3 py-1.5 backdrop-blur-md">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_5px_#4ade80]"></span>
            <span className="text-[9px] text-green-400 font-bold uppercase tracking-wider">Online</span>
          </div>
        </header>

        {/* ===== WELCOMING HERO ===== */}
        <div className="px-6 mt-6 mb-5">
          <div className="flex items-center gap-1.5 mb-3 animate-slide-up-1">
            <div className="flex -space-x-2">
              <img src="/splash/layers/lion.png" alt="" className="w-6 h-6 rounded-full border border-[#FFD400]/50 object-cover bg-black" />
              <img src="/plu-logo-96.png" alt="" className="w-6 h-6 rounded-full border border-[#FFD400]/50 object-cover bg-black" />
              <div className="w-6 h-6 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[8px] font-bold text-white/60">+255K</div>
            </div>
            <span className="text-[10px] text-white/50 font-medium tracking-wide">Join the movement across 146 districts</span>
          </div>
          
          <h1 className="text-[38px] font-black text-white leading-[1.1] tracking-tight drop-shadow-lg">
            <span className="inline-block animate-word-up" style={{ animationDelay: "0.1s" }}>Welcome</span>{" "}
            <span className="inline-block animate-word-up" style={{ animationDelay: "0.2s" }}>to</span> <br/>
            <span className="inline-block animate-word-up text-transparent bg-clip-text bg-gradient-to-r from-[#FFD400] to-[#E60012]" style={{ animationDelay: "0.3s" }}>The Movement.</span>
          </h1>
          <p className="text-[11px] text-[#FFD400] font-bold tracking-[0.25em] uppercase mt-3 animate-slide-up-2">
            One God · One People · One Army
          </p>
        </div>

        {/* ===== ANIMATED DATA CARD ===== */}
        <div className="px-6 mb-6 animate-slide-up-2">
          <div className="relative w-full overflow-hidden rounded-2xl bg-[#0a0a0a]/80 border-2 border-transparent backdrop-blur-xl p-5 shadow-[0_0_30px_rgba(255,212,0,0.1)] plu-card-pulse" 
               style={{ backgroundImage: "linear-gradient(#0a0a0a, #0a0a0a), linear-gradient(135deg, #FFD400, #E60012)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box" }}>
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#FFD400] via-[#E60012] to-[#FFD400] animate-shimmer" />
            <div className="relative h-[100px] overflow-hidden">
              <div className="plu-data-slide">
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Vision</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">A united, patriotic, disciplined, prosperous, self-reliant and sovereign Uganda where every citizen contributes to national development.</p>
              </div>
              <div className="plu-data-slide" style={{ animationDelay: "4s" }}>
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Mission</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">To mobilise Ugandans to fulfil their civic duties as citizens of this land, for the benefit of society as a whole.</p>
              </div>
              <div className="plu-data-slide" style={{ animationDelay: "8s" }}>
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Journey</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">From the MK Movement (April 2022) to the Patriotic League of Uganda (February 7, 2024) — built on service and national pride.</p>
              </div>
              <div className="plu-data-slide" style={{ animationDelay: "12s" }}>
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Momentum</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">Over <span className="font-bold text-white">255,000</span> online registrations across <span className="font-bold text-white">146</span> districts. Kitgum leads with 26,706 endorsements.</p>
              </div>
              <div className="plu-data-slide" style={{ animationDelay: "16s" }}>
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Reach</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">Active chapters in the UK, Ireland, and Australia. Nearly 1,400 diaspora patriots registered. A truly global movement.</p>
              </div>
              <div className="plu-data-slide" style={{ animationDelay: "20s" }}>
                <p className="text-[10px] font-black text-[#FFD400] uppercase tracking-[0.25em] mb-1.5">Our Leader</p>
                <p className="text-[12px] text-white/90 font-medium leading-relaxed">Chaired by Gen. Muhoozi Kainerugaba — Chief of Defence Forces and Senior Presidential Advisor on Special Operations.</p>
              </div>
            </div>
            <div className="flex justify-center gap-1.5 mt-3">
              <span className="w-2 h-2 rounded-full bg-[#FFD400] shadow-[0_0_8px_#FFD400]"></span>
              <span className="w-2 h-2 rounded-full bg-white/20"></span>
              <span className="w-2 h-2 rounded-full bg-white/20"></span>
              <span className="w-2 h-2 rounded-full bg-white/20"></span>
              <span className="w-2 h-2 rounded-full bg-white/20"></span>
              <span className="w-2 h-2 rounded-full bg-white/20"></span>
            </div>
          </div>
        </div>

        {/* ===== AUTH FORM ===== */}
        <div className="px-6 pb-8 animate-slide-up-3">
          <div className="bg-[#0a0a0a]/60 backdrop-blur-3xl border border-white/10 rounded-[32px] p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden ring-1 ring-white/5">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#FFD400] via-[#E60012] to-[#FFD400] opacity-80" />

            {error && (
              <div role="alert" className="mb-5 p-3.5 bg-[#E60012]/20 border border-[#E60012]/50 text-white rounded-xl text-xs font-medium flex items-start gap-2.5 animate-shake backdrop-blur-md">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E60012]" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div role="status" className="mb-5 p-3.5 bg-green-500/20 border border-green-500/50 text-white rounded-xl text-xs font-medium flex items-start gap-2.5 animate-fade-in backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-green-400" />
                <span>{success}</span>
              </div>
            )}

            {view === "login" && (
              <form onSubmit={submitLogin} className="space-y-4" noValidate>
                <div className="relative group">
                  <input
                    id="identifier" ref={firstRef} type="text" inputMode="email" autoComplete="username" autoCapitalize="none" spellCheck={false}
                    value={identifier} onChange={e => { setIdentifier(e.target.value); setFieldError(f => ({...f, identifier: "" })); }}
                    placeholder=" "
                    className={`peer w-full h-14 pl-12 pr-10 bg-black/40 border rounded-xl text-white text-[15px] focus:outline-none focus:bg-white/5 transition-all ${fieldError.identifier ? "border-[#E60012]/60" : "border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]"}`}
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 peer-focus:text-[#FFD400] transition-colors pointer-events-none" />
                  <label htmlFor="identifier" className="absolute left-12 top-1/2 -translate-y-1/2 text-white/40 text-[15px] pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">
                    PC Number or Phone
                  </label>
                  {identifier && (
                    <button type="button" onClick={() => setIdentifier("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1 transition-colors z-10">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {fieldError.identifier && <p className="text-[11px] text-[#E60012] ml-1 font-medium">{fieldError.identifier}</p>}

                <div className="relative group">
                  <input
                    id="pin" type={showPin ? "text" : "password"} inputMode="numeric" autoComplete="current-password" maxLength={6}
                    value={pin} onChange={e => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setFieldError(f => ({...f, pin: "" })); }}
                    placeholder=" "
                    className={`peer w-full h-14 pl-12 pr-12 bg-black/40 border rounded-xl text-white font-mono tracking-[0.3em] text-lg focus:outline-none focus:bg-white/5 transition-all ${fieldError.pin ? "border-[#E60012]/60" : "border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]"}`}
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 peer-focus:text-[#FFD400] transition-colors pointer-events-none" />
                  <label htmlFor="pin" className="absolute left-12 top-1/2 -translate-y-1/2 text-white/40 text-[15px] pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">
                    6-Digit PIN
                  </label>
                  <button type="button" onClick={() => setShowPin(!showPin)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#FFD400] p-1 transition-colors z-10">
                    {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldError.pin && <p className="text-[11px] text-[#E60012] ml-1 font-medium">{fieldError.pin}</p>}

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                    <div className="relative flex items-center justify-center w-5 h-5 rounded border border-white/20 bg-black/40 group-hover:border-[#FFD400]/50 transition-colors">
                      <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                      <div className="w-2.5 h-2.5 rounded-sm bg-[#FFD400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                    </div>
                    <span className="text-[12px] text-white/60 group-hover:text-white/80 transition-colors">Keep me signed in</span>
                  </label>
                  <button type="button" onClick={() => { setView("forgot"); setError(""); setSuccess(""); setFieldError({}); }} className="text-[12px] font-bold text-[#FFD400] hover:text-white transition-colors">
                    Forgot PIN?
                  </button>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer select-none group">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 rounded border border-white/20 bg-black/40 group-hover:border-[#FFD400]/50 transition-colors">
                    <input type="checkbox" checked={consent} onChange={e => { setConsent(e.target.checked); setFieldError(f => ({...f, consent: "" })); }} className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#FFD400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <span className="text-[12px] text-white/60 leading-snug group-hover:text-white/80 transition-colors">
                    I agree to the{" "}
                    <button type="button" onClick={() => setModal("terms")} className="text-[#FFD400] hover:underline hover:text-white transition-colors font-medium">Terms</button>{" "}
                    and{" "}
                    <button type="button" onClick={() => setModal("privacy")} className="text-[#FFD400] hover:underline hover:text-white transition-colors font-medium">Privacy Policy</button>
                  </span>
                </label>
                {fieldError.consent && <p className="text-[11px] text-[#E60012] ml-1 font-medium">{fieldError.consent}</p>}

                <button
                  type="submit" disabled={busy}
                  className="w-full mt-2 h-14 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)] hover:shadow-[0_0_30px_rgba(255,212,0,0.4)] relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
                  {busy ? "Signing in..." : "Sign In"}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-3 opacity-60">
                  <span className="flex items-center gap-1 text-[10px] text-white/60"><ShieldCheck className="w-3 h-3" /> 256-bit encrypted</span>
                  <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                  <span className="flex items-center gap-1 text-[10px] text-white/60"><Globe className="w-3 h-3" /> Official PLU platform</span>
                  <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                  <span className="flex items-center gap-1 text-[10px] text-white/60"><CheckCircle2 className="w-3 h-3" /> 255K+ members</span>
                </div>

                <div className="text-center pt-2">
                  <p className="text-[13px] text-white/50">
                    New to PLU?{" "}
                    <button type="button" onClick={() => { setView("register"); setError(""); setSuccess(""); setFieldError({}); }} className="text-[#FFD400] font-bold hover:text-white transition-colors inline-flex items-center gap-1">
                      Create Account <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </p>
                </div>
              </form>
            )}

            {view === "register" && (
              <form onSubmit={submitRegister} className="space-y-4 animate-fade-in" noValidate>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-black text-white">Create Account</h2>
                  <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); setFieldError({}); }} className="text-xs text-white/60 hover:text-white flex items-center gap-1 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                </div>
                <p className="text-[12px] text-white/50 mb-4">Join PLU Mobi. Your PC number is issued immediately.</p>

                <div className="flex gap-1.5 mb-6">
                  <div className="h-1 flex-1 rounded-full bg-[#FFD400] shadow-[0_0_8px_rgba(255,212,0,0.5)]"></div>
                  <div className="h-1 flex-1 rounded-full bg-white/10"></div>
                  <div className="h-1 flex-1 rounded-full bg-white/10"></div>
                </div>

                <div className="relative group">
                  <input type="text" value={regName} onChange={e => setRegName(e.target.value)} maxLength={80} placeholder=" " required
                    className={"peer w-full h-14 px-4 pt-4 bg-black/40 border rounded-xl text-white text-sm focus:outline-none focus:bg-white/5 transition-all" + (fieldError.regName? " border-[#E60012]/60" : " border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]")} />
                  <label className="absolute left-4 top-4 text-white/40 text-sm pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">Full Name</label>
                </div>
                {fieldError.regName && <p className="text-[11px] text-[#E60012] mt-1">{fieldError.regName}</p>}

                <div className="relative group">
                  <input type="tel" value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder=" " required
                    className={"peer w-full h-14 px-4 pt-4 bg-black/40 border rounded-xl text-white text-sm focus:outline-none focus:bg-white/5 transition-all" + (fieldError.regPhone? " border-[#E60012]/60" : " border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]")} />
                  <label className="absolute left-4 top-4 text-white/40 text-sm pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">Phone Number</label>
                </div>
                {fieldError.regPhone && <p className="text-[11px] text-[#E60012] mt-1">{fieldError.regPhone}</p>}

                <div className="relative group">
                  <input type={regShowPin? "text": "password"} inputMode="numeric" maxLength={6} value={regPin}
                    onChange={e => setRegPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder=" " required
                    className={"peer w-full h-14 px-4 pt-4 pr-12 bg-black/40 border rounded-xl text-white font-mono tracking-widest focus:outline-none focus:bg-white/5 transition-all" + (fieldError.regPin? " border-[#E60012]/60" : " border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]")} />
                  <label className="absolute left-4 top-4 text-white/40 text-sm pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">6-Digit PIN</label>
                  <button type="button" onClick={() => setRegShowPin(!regShowPin)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#FFD400] p-1 transition-colors z-10">
                    {regShowPin? <EyeOff className="w-4 h-4" />: <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {fieldError.regPin && <p className="text-[11px] text-[#E60012] mt-1">{fieldError.regPin}</p>}

                <div className="grid grid-cols-2 gap-3">
                  <div className="relative group">
                    <select value={regSex} onChange={e => setRegSex(e.target.value as "MALE"|"FEMALE"|"")}
                      className={"w-full h-14 px-3 pt-4 bg-black/40 border rounded-xl text-white text-sm focus:outline-none focus:border-[#FFD400] transition-all appearance-none" + (fieldError.regSex? " border-[#E60012]/60" : " border-white/10")}>
                      <option value="" className="bg-[#0a0a0a]">Select Sex</option>
                      <option value="MALE" className="bg-[#0a0a0a]">Male</option>
                      <option value="FEMALE" className="bg-[#0a0a0a]">Female</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                  </div>
                  <div className="relative group">
                    <input type="number" value={regAge} onChange={e => setRegAge(e.target.value)} placeholder=" " min="16" max="120"
                      className={"peer w-full h-14 px-4 pt-4 bg-black/40 border rounded-xl text-white text-sm focus:outline-none focus:bg-white/5 transition-all" + (fieldError.regAge? " border-[#E60012]/60" : " border-white/10 focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400]")} />
                    <label className="absolute left-4 top-4 text-white/40 text-sm pointer-events-none transition-all peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-[#FFD400] peer-focus:font-bold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-[#FFD400] peer-[:not(:placeholder-shown)]:font-bold">Age</label>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-white/60 uppercase tracking-wider mb-1.5">Pathway</label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-black/40 border border-white/10 rounded-xl">
                    <button type="button" onClick={() => setRegPathway("UGANDA")} className={"py-2.5 rounded-lg text-sm font-bold transition-all " + (regPathway === "UGANDA"? "bg-[#FFD400] text-black shadow-lg" : "text-white/60 hover:text-white")}>Uganda</button>
                    <button type="button" onClick={() => setRegPathway("DIASPORA")} className={"py-2.5 rounded-lg text-sm font-bold transition-all " + (regPathway === "DIASPORA"? "bg-[#FFD400] text-black shadow-lg" : "text-white/60 hover:text-white")}>Diaspora</button>
                  </div>
                </div>

                {regPathway === "UGANDA" ? (
                  <UgandaLocationSelect value={regLocationObj} onChange={setRegLocationObj} errors={{ region: fieldError.regLocation, district: fieldError.regLocation, subCounty: fieldError.regSubCounty, village: fieldError.regVillage }} />
                ) : (
                  <DiasporaLocationSelect value={regDiaspora} onChange={setRegDiaspora} />
                )}

                <label className="flex items-start gap-2.5 cursor-pointer select-none group pt-1">
                  <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 rounded border border-white/20 bg-black/40 group-hover:border-[#FFD400]/50 transition-colors">
                    <input type="checkbox" checked={regConsent} onChange={e => setRegConsent(e.target.checked)} className="absolute opacity-0 w-full h-full cursor-pointer peer" />
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#FFD400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                  </div>
                  <span className="text-[12px] text-white/60 leading-snug group-hover:text-white/80 transition-colors">
                    I agree to the <button type="button" onClick={() => setModal("terms")} className="text-[#FFD400] hover:underline font-medium">Terms</button> and <button type="button" onClick={() => setModal("privacy")} className="text-[#FFD400] hover:underline font-medium">Privacy Policy</button>
                  </span>
                </label>
                {fieldError.regConsent && <p className="text-[11px] text-[#E60012]">{fieldError.regConsent}</p>}

                <button type="submit" disabled={busy}
                  className="w-full h-14 mt-2 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)] hover:shadow-[0_0_30px_rgba(255,212,0,0.4)]">
                  {busy? <Loader2 className="w-5 h-5 animate-spin" />: <User className="w-5 h-5" />}
                  {busy? "Creating..." : "Create Account"}
                </button>
              </form>
            )}

            {view === "success" && (
              <div className="space-y-4 animate-fade-in">
                <div className="text-center pt-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 mb-4 shadow-[0_0_20px_rgba(34,197,94,0.2)] animate-bounce-in">
                    <CheckCircle2 className="w-10 h-10 text-green-400" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-1">Account Created</h2>
                  <p className="text-sm text-white/60">Welcome to PLU Mobi</p>
                </div>

                {regSuccessPc && (
                  <div className="p-5 bg-[#FFD400]/10 border border-[#FFD400]/30 rounded-xl text-center relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#FFD400] via-white to-[#FFD400] animate-shimmer" />
                    <p className="text-[10px] text-[#FFD400] uppercase tracking-widest font-bold mb-1">Your PC Number</p>
                    <p className="text-3xl font-black text-[#FFD400] font-mono tracking-wider drop-shadow-md">{regSuccessPc}</p>
                    <p className="text-[10px] text-white/50 mt-2">Save this - it is your permanent member ID</p>
                  </div>
                )}

                <div className="bg-black/40 border border-white/10 rounded-xl p-4">
                  <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">What happens next</p>
                  <ul className="space-y-3 text-[13px] text-white/70">
                    <li className="flex items-start gap-2"><span className="text-[#FFD400] mt-0.5">●</span><span>Your ID photo is under review. Approval typically takes up to 24 hours.</span></li>
                    <li className="flex items-start gap-2"><span className="text-[#FFD400] mt-0.5">●</span><span>A confirmation email has been sent to your registered address.</span></li>
                    <li className="flex items-start gap-2"><span className="text-[#FFD400] mt-0.5">●</span><span>Once approved, your PLU card will be issued.</span></li>
                  </ul>
                </div>

                <button type="button" onClick={() => navigate("/dashboard")}
                  className="w-full h-14 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)]">
                  Continue to Dashboard <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {view === "mfa" && (
              <form onSubmit={submitMfa} className="space-y-4 animate-fade-in" noValidate>
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Two-factor verification</h2>
                  <p className="text-[13px] text-white/60 mb-4">Enter the 6-digit code from your authenticator app.</p>
                  <input ref={mfaRef} type="text" inputMode="numeric" maxLength={8} value={mfaCode}
                    onChange={e => setMfaCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8))}
                    placeholder="000000"
                    className="w-full h-14 px-4 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 text-center tracking-[0.5em] font-mono text-xl focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all" required />
                </div>
                <button type="submit" disabled={busy || mfaCode.length < 6}
                  className="w-full h-14 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)]">
                  {busy? <Loader2 className="w-5 h-5 animate-spin" />: <ShieldCheck className="w-5 h-5" />}
                  {busy? "Verifying..." : "Verify"}
                </button>
                <button type="button" onClick={() => { setView("login"); setMfaCode(""); setMfaToken(""); setError(""); }}
                  className="w-full text-xs text-white/60 hover:text-white transition flex items-center justify-center gap-1 py-2">
                  <ArrowLeft className="w-3 h-3" /> Back to sign in
                </button>
              </form>
            )}

            {view === "forgot" && (
              <form onSubmit={submitForgot} className="space-y-4 animate-fade-in" noValidate>
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Reset your PIN</h2>
                  <p className="text-[13px] text-white/60 mb-4">Enter your phone number or email. We will send a reset code.</p>
                  <input type="text" value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="Phone or email" maxLength={50} required
                    className="w-full h-14 px-4 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 text-[15px] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all" />
                </div>
                <button type="submit" disabled={busy}
                  className="w-full h-14 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)]">
                  {busy? <Loader2 className="w-5 h-5 animate-spin" />: <Mail className="w-5 h-5" />}
                  {busy? "Sending..." : "Send Reset Code"}
                </button>
                <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); }}
                  className="w-full text-xs text-white/60 hover:text-white transition flex items-center justify-center gap-1 py-2">
                  <ArrowLeft className="w-3 h-3" /> Back to sign in
                </button>
              </form>
            )}

            {view === "reset" && (
              <form onSubmit={submitReset} className="space-y-4 animate-fade-in" noValidate>
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Enter reset code</h2>
                  <p className="text-[13px] text-white/60 mb-4">Paste the code from your email, then choose a new 6-digit PIN.</p>
                  <input type="text" value={resetToken} onChange={e => setResetToken(e.target.value.trim())} placeholder="Reset code" required
                    className="w-full h-12 mb-3 px-4 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#FFD400] transition-all" />
                  <div className="relative">
                    <input type={showNewPin? "text": "password"} inputMode="numeric" maxLength={6} value={newPin} onChange={e => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="New 6-digit PIN" required
                      className="w-full h-14 px-4 pr-12 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 font-mono tracking-widest text-lg focus:outline-none focus:border-[#FFD400] transition-all" />
                    <button type="button" onClick={() => setShowNewPin(!showNewPin)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-[#FFD400] p-1 transition-colors">
                      {showNewPin? <EyeOff className="w-5 h-5" />: <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={busy || newPin.length !== 6 || !resetToken}
                  className="w-full h-14 bg-[#FFD400] text-black font-black text-[15px] uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 hover:bg-[#E5B800] active:scale-[0.97] disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(255,212,0,0.2)]">
                  {busy? <Loader2 className="w-5 h-5 animate-spin" />: <CheckCircle2 className="w-5 h-5" />}
                  {busy? "Updating..." : "Set New PIN"}
                </button>
                <button type="button" onClick={() => { setView("login"); setError(""); setSuccess(""); }}
                  className="w-full text-xs text-white/60 hover:text-white transition flex items-center justify-center gap-1 py-2">
                  <ArrowLeft className="w-3 h-3" /> Back to sign in
                </button>
              </form>
            )}
          </div>

          {view === "login" && (
            <div className="animate-fade-in">
              <div className="mt-6 flex items-center justify-center gap-6 text-[11px] font-medium text-white/40">
                <button type="button" onClick={() => setModal("privacy")} className="hover:text-[#FFD400] transition-colors">Privacy</button>
                <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                <button type="button" onClick={() => setModal("terms")} className="hover:text-[#FFD400] transition-colors">Terms</button>
                <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                <button type="button" onClick={() => setModal("support")} className="hover:text-[#FFD400] transition-colors">Support</button>
              </div>
              <p className="text-center text-[9px] text-white/20 mt-4 tracking-[0.2em] uppercase font-medium">
                2026 Patriotic League of Uganda
              </p>
            </div>
          )}
        </div>
      </div>

      {!showLogin && (
        <>
          <div className={"absolute top-0 left-0 right-0 h-1/2 bg-[#e9e4da] overflow-hidden transition-transform duration-1000 ease-in-out z-40 " + (exiting? "-translate-y-full": "translate-y-0")}>
            <div className="absolute inset-0" style={{ animation: "pluPush 10s ease-out forwards" }}>
              <img src="/splash/mk-portrait.jpg" alt="Gen. Muhoozi" className="w-full h-full object-cover object-top" />
            </div>
          </div>
          <div className={"absolute bottom-0 left-0 right-0 h-1/2 bg-[#ffff01] flex items-center justify-center overflow-hidden transition-transform duration-1000 ease-in-out z-40 " + (exiting? "translate-y-full": "translate-y-0")}>
            <div className="relative w-[70%] max-w-[300px] aspect-[382/523]" style={{ animation: "pluDrift 10s ease-out forwards" }}>
              <img src="/splash/layers/ribbon.png" alt="" className="absolute top-[10%] left-[15%] w-[72%]" style={{ animation: "pluWipeX 1s ease-out 0.5s both" }} />
              <img src="/splash/layers/lion.png" alt="" className="absolute top-[27%] left-[20%] w-[62%]" style={{ animation: "pluLionIn 1.5s ease-out 1s both" }} />
              <img src="/splash/layers/line1.png" alt="" className="absolute top-[59%] left-[10%] w-[79%]" style={{ animation: "pluUp 1s ease-out 2.5s both" }} />
              <img src="/splash/layers/line2.png" alt="" className="absolute top-[71%] left-[18%] w-[65%]" style={{ animation: "pluUp 1s ease-out 3s both" }} />
              <img src="/splash/layers/line3.png" alt="" className="absolute top-[86%] left-[25%] w-[54%]" style={{ animation: "pluUp 1s ease-out 3.5s both" }} />
            </div>
          </div>
          <div className={"absolute top-1/2 left-0 right-0 h-2 -mt-1 bg-black/10 transition-opacity duration-500 z-50 " + (exiting? "opacity-0": "opacity-100")}>
            <div className="h-full bg-gradient-to-r from-black via-[#FFD400] to-[#E60012]" style={{ animation: "loadBar 10s linear forwards" }}></div>
          </div>
        </>
      )}

      {PolicyModal()}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp1 { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp2 { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp3 { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-5px)} 40%,80%{transform:translateX(5px)} }
        @keyframes wordUp { from { opacity: 0; transform: translateY(20px) rotateX(-30deg); } to { opacity: 1; transform: translateY(0) rotateX(0); } }
        @keyframes bounceIn { 0% { transform: scale(0.3); opacity: 0; } 50% { transform: scale(1.05); } 70% { transform: scale(0.9); } 100% { transform: scale(1); opacity: 1; } }
        .animate-fade-in-down { animation: fadeInDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-slide-up-1 { animation: slideUp1 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both; }
        .animate-slide-up-2 { animation: slideUp2 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both; }
        .animate-slide-up-3 { animation: slideUp3 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both; }
        .animate-fade-in { animation: fadeIn 0.6s ease-out both; }
        .animate-shake { animation: shake 0.4s ease-in-out; }
        .animate-word-up { animation: wordUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .animate-bounce-in { animation: bounceIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .animate-shimmer { animation: shimmer 2s infinite; }
        @keyframes kenBurns { 0% { transform: scale(1) translate(0, 0); } 100% { transform: scale(1.1) translate(-1%, -1%); } }
        @keyframes loadBar { 0% { width: 0%; } 100% { width: 100%; } }
        @keyframes pluPush { to { transform: scale(1.22); } }
        @keyframes pluDrift { to { transform: scale(1.07); } }
        @keyframes pluWipeX { 0% { clip-path: inset(0 100% 0 0); } 100% { clip-path: inset(0 0 0 0); } }
        @keyframes pluLionIn { 0% { clip-path: inset(100% 0 0); transform: translateY(14px) scale(1.05); } 100% { clip-path: inset(0 0 0 0); transform: translateY(0) scale(1); } }
        @keyframes pluUp { 0% { transform: translateY(100%); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        @keyframes pluCardPulse { 0%,100% { box-shadow: 0 0 20px rgba(255,212,0,0.1); } 50% { box-shadow: 0 0 30px rgba(230,0,18,0.2); } }
        .plu-card-pulse { animation: pluCardPulse 6s infinite; }
        @keyframes pluDataFade { 0% { opacity: 0; transform: translateY(8px); } 4%,14% { opacity: 1; transform: translateY(0); } 18%,100% { opacity: 0; transform: translateY(-8px); } }
        .plu-data-slide { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; opacity: 0; animation: pluDataFade 24s infinite; }
        .plu-data-slide:nth-child(2) { animation-delay: 4s; }
        .plu-data-slide:nth-child(3) { animation-delay: 8s; }
        .plu-data-slide:nth-child(4) { animation-delay: 12s; }
        .plu-data-slide:nth-child(5) { animation-delay: 16s; }
        .plu-data-slide:nth-child(6) { animation-delay: 20s; }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
    </div>
  );
}