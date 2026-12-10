import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Eye, EyeOff, User, Lock, ArrowRight, AlertCircle } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!identifier || !pin) {
      setError("Please enter your phone/PC number and 6-digit PIN.");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans text-[#FFD400]">
      
      {/* Header */}
      <header className="border-b border-[#27272A] bg-black w-full">
        <div className="max-w-[600px] mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FFD400] rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-black" />
          </div>
          <span className="text-2xl font-extrabold text-[#FFD400]">PLU MOBI</span>
        </div>
      </header>

      {/* Main Content - Centered Single Column */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 py-12 w-full">
        <div className="w-full max-w-[450px]">
          
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-extrabold text-[#FFD400] mb-2 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-[15px] text-[#FFD400]/70 font-medium">
              Sign in to access your Command Center.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div role="alert" className="mb-6 p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
              <span className="text-[14px] text-[#EF4444] font-bold">{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Phone Input */}
            <div>
              <label htmlFor="identifier" className="block text-[13px] font-bold text-[#FFD400] uppercase tracking-wider mb-2">
                PC Number or Phone
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FFD400]/50" />
                <input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. PC-001 or +256700123456"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#27272A] bg-[#121212] text-[#FFD400] placeholder-[#FFD400]/30 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all font-medium"
                  disabled={busy}
                  required
                />
              </div>
            </div>

            {/* PIN Input */}
            <div>
              <label htmlFor="pin" className="block text-[13px] font-bold text-[#FFD400] uppercase tracking-wider mb-2">
                6-Digit PIN
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FFD400]/50" />
                <input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••••"
                  className="w-full pl-12 pr-12 py-4 rounded-xl border border-[#27272A] bg-[#121212] text-[#FFD400] placeholder-[#FFD400]/30 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all font-mono tracking-widest text-lg"
                  disabled={busy}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FFD400]/50 hover:text-[#FFD400] transition-colors"
                >
                  {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me / Forgot PIN */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-[#FFD400]/70 font-medium cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#FFD400] rounded" />
                Keep me signed in
              </label>
              <a href="/login/forgot-pin" className="text-sm font-bold text-[#FFD400] hover:underline">
                Forgot PIN?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={busy}
              className="w-full h-14 rounded-xl bg-[#FFD400] text-black font-extrabold text-lg hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {busy ? "Signing in..." : "Sign In"}
              {!busy && <ArrowRight className="w-5 h-5" />}
            </button>

            {/* Register Link */}
            <div className="text-center pt-6 mt-6 border-t border-[#27272A]">
              <span className="text-[15px] text-[#FFD400]/70">
                New to PLU?{" "}
              </span>
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-[15px] font-extrabold text-[#FFD400] hover:underline"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272A] bg-black w-full">
        <div className="max-w-[600px] mx-auto px-4 py-6 flex flex-col items-center gap-2">
          <div className="flex gap-4 text-[13px] font-bold text-[#FFD400]/60">
            <a href="/privacy" className="hover:text-[#FFD400]">Privacy</a>
            <a href="/terms" className="hover:text-[#FFD400]">Terms</a>
            <a href="/support" className="hover:text-[#FFD400]">Support</a>
          </div>
          <p className="text-[12px] font-medium text-[#FFD400]/40">
            © 2026 Patriotic League of Uganda
          </p>
        </div>
      </footer>
    </div>
  );
}
