import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, LogIn, Eye, EyeOff, User, Lock, Mail, Phone, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+256", label: "UG" },
  { code: "+254", label: "KE" },
  { code: "+255", label: "TZ" },
  { code: "+250", label: "RW" },
];

export default function Splash() {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "register">("login");
  const [identifier, setIdentifier] = useState("");
  const [countryCode, setCountryCode] = useState("+256");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPin, setRegPin] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!identifier || !pin) {
      setError("Enter your PC number/phone and PIN");
      return;
    }
    setBusy(true);
    // Simulate API call
    setTimeout(() => {
      setBusy(false);
      navigate("/dashboard");
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!regName || !regPhone || !regPin) {
      setError("All fields are required");
      return;
    }
    if (!consent) {
      setError("You must accept the privacy policy");
      return;
    }
    if (regPin.length !== 6) {
      setError("PIN must be exactly 6 digits");
      return;
    }
    setBusy(true);
    // Simulate API call
    setTimeout(() => {
      setBusy(false);
      setSuccess("Account created. Please sign in.");
      setView("login");
      setIdentifier(countryCode + regPhone.replace(/^0+/, ""));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-[#27272A]">
        <div className="max-w-[600px] mx-auto px-4 py-4">
          <span className="text-2xl font-extrabold text-white">PLU</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-[600px] mx-auto w-full px-4 py-8">
        {/* Hero */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white mb-3 tracking-tight">
            Welcome to Patriotic League of Uganda
          </h1>
          <p className="text-[15px] text-[#A1A1AA]">
            Sign in to manage your membership, verify cadres, and stay connected.
          </p>
        </div>

        {/* Success message */}
        {success && (
          <div role="status" className="mb-4 p-3 rounded-lg bg-[#10B981]/10 flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
            <span className="text-[14px] text-[#10B981]">{success}</span>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div role="alert" className="mb-4 p-3 rounded-lg bg-[#EF4444]/10 flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
            <span className="text-[14px] text-[#EF4444]">{error}</span>
          </div>
        )}

        {/* Login form */}
        {view === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="identifier" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                PC Number or Phone
              </label>
              <input
                id="identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. PC-001 or +256700123456"
                className="w-full px-4 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                disabled={busy}
                required
              />
            </div>

            <div>
              <label htmlFor="pin" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                6-Digit PIN
              </label>
              <div className="relative">
                <input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  autoComplete="current-password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••••"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                  disabled={busy}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#71717A]"
                  aria-label={showPin ? "Hide PIN" : "Show PIN"}
                >
                  {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full h-12 rounded-full bg-[#FFD400] text-black font-bold text-[15px] hover:bg-[#E6BF00] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {busy ? "Signing in..." : "Sign In"}
              {!busy && <ArrowRight className="w-5 h-5" />}
            </button>

            <div className="text-center pt-4">
              <span className="text-[15px] text-[#A1A1AA]">
                New to PLU?{" "}
              </span>
              <button
                type="button"
                onClick={() => { setView("register"); setError(""); setSuccess(""); }}
                className="text-[15px] font-semibold text-[#FFD400] hover:underline"
              >
                Create Account
              </button>
            </div>
          </form>
        )}

        {/* Register form */}
        {view === "register" && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label htmlFor="regName" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                Full Name
              </label>
              <input
                id="regName"
                type="text"
                autoComplete="name"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                disabled={busy}
                required
              />
            </div>

            <div>
              <label htmlFor="regPhone" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                Phone Number
              </label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="px-3 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white"
                  aria-label="Country code"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>{c.label} {c.code}</option>
                  ))}
                </select>
                <input
                  id="regPhone"
                  type="tel"
                  autoComplete="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="700123456"
                  className="flex-1 px-4 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                  disabled={busy}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="regEmail" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                Email (optional)
              </label>
              <input
                id="regEmail"
                type="email"
                autoComplete="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                disabled={busy}
              />
            </div>

            <div>
              <label htmlFor="regPin" className="block text-[14px] font-semibold text-[#A1A1AA] mb-1.5">
                6-Digit PIN
              </label>
              <input
                id="regPin"
                type="password"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                autoComplete="new-password"
                value={regPin}
                onChange={(e) => setRegPin(e.target.value.replace(/\D/g, ""))}
                placeholder="Choose 6 digits"
                className="w-full px-4 py-3 rounded-lg border border-[#27272A] bg-[#121212] text-white focus:outline-none focus:border-[#FFD400]"
                disabled={busy}
                required
              />
            </div>

            <div className="flex items-start gap-2">
              <input
                id="consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
                required
              />
              <label htmlFor="consent" className="text-[13px] text-[#A1A1AA]">
                I agree to the <a href="/privacy/consent" className="text-[#FFD400] hover:underline">Privacy Policy</a> and consent to data processing per Uganda's DPPA 2019.
              </label>
            </div>

            <button
              type="submit"
              disabled={busy || !consent}
              className="w-full h-12 rounded-full bg-[#FFD400] text-black font-bold text-[15px] hover:bg-[#E6BF00] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {busy ? "Creating..." : "Create Account"}
            </button>

            <div className="text-center pt-4">
              <span className="text-[15px] text-[#A1A1AA]">
                Already have an account?{" "}
              </span>
              <button
                type="button"
                onClick={() => { setView("login"); setError(""); setSuccess(""); }}
                className="text-[15px] font-semibold text-[#FFD400] hover:underline"
              >
                Sign In
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272A] mt-8">
        <div className="max-w-[600px] mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-[#A1A1AA]">
            <a href="/privacy" className="hover:underline">Privacy</a>
            <span aria-hidden="true">·</span>
            <a href="/terms" className="hover:underline">Terms</a>
            <span aria-hidden="true">·</span>
            <a href="/support" className="hover:underline">Support</a>
          </div>
          <p className="text-center text-[12px] text-[#A1A1AA] mt-3">
            © 2026 Patriotic League of Uganda
          </p>
        </div>
      </footer>
    </div>
  );
}
