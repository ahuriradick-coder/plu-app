import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, LogIn, Eye, EyeOff, User, Lock, Mail, Phone, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "register">("login");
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
      <header className="border-b border-[#27272A] bg-black">
        <div className="max-w-[600px] mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#FFD400] rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-extrabold text-[#FFD400]">PLU MOBI</span>
        </div>
      </header>

      {/* Main Container - Split View for Image + Form */}
      <div className="flex-1 flex flex-col md:flex-row max-w-[1200px] mx-auto w-full">
        
        {/* LEFT: Background Image (Hidden on Mobile to save space, or shown top) */}
        <div 
          className="hidden md:block w-1/2 relative bg-black"
          style={{
            backgroundImage: 'url("/splash/mk-portrait.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center 20%',
          }}
        >
          {/* Dark overlay to ensure text is readable if placed here, but we put text on the right */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* RIGHT: The Form */}
        <main className="w-full md:w-1/2 bg-black p-6 md:p-12 flex flex-col justify-center">
          
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-[#FFD400] mb-3 tracking-tight leading-tight">
              Welcome to Patriotic League of Uganda
            </h1>
            <p className="text-[15px] text-[#FFD400]/70 font-medium">
              Sign in to manage your membership, verify cadres, and stay connected with the movement.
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
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#27272A] bg-black text-[#FFD400] placeholder-[#FFD400]/30 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all font-medium"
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
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-[#27272A] bg-black text-[#FFD400] placeholder-[#FFD400]/30 focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all font-mono tracking-widest"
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
              className="w-full h-14 rounded-xl bg-[#FFD400] text-black font-extrabold text-lg hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,212,0,0.3)]"
            >
              {busy ? "Signing in..." : "Sign In"}
              {!busy && <ArrowRight className="w-5 h-5" />}
            </button>

            {/* Register Toggle */}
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
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#27272A] bg-black">
        <div className="max-w-[1200px] mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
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
