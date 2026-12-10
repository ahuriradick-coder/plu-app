import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Eye, EyeOff, User, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-black text-white font-sans">
      
      {/* ========================================================= */}
      {/* LEFT PANE: THE IMAGE AND BRANDING (Hidden on Mobile) */}
      {/* ========================================================= */}
      <div 
        className="hidden md:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        style={{
          backgroundImage: 'url("/splash/mk-portrait.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      >
        {/* Dark gradient overlay so text is readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <img src="/plu-logo-circle.png" alt="PLU Logo" className="w-12 h-12 object-contain rounded-full bg-white" />
            <span className="text-2xl font-extrabold tracking-tight text-white">PLU MOBI</span>
          </div>
          <h1 className="text-5xl font-extrabold leading-tight mb-4 text-white">
            Welcome to the <br />
            <span className="text-[#FFD400]">Patriotic League.</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-md">
            Sign in to manage your membership, verify cadres, and stay connected with the movement.
          </p>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-3 text-sm text-white">
            <CheckCircle2 className="w-5 h-5 text-[#FFD400]" />
            <span>Bank-grade security (OWASP Compliant)</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-white">
            <CheckCircle2 className="w-5 h-5 text-[#FFD400]" />
            <span>DPPA 2019 Data Protection guaranteed</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT PANE: THE LOGIN FORM (Full width on Mobile) */}
      {/* ========================================================= */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-20 bg-black">
        <div className="w-full max-w-md mx-auto">
          
          {/* Mobile Logo */}
          <div className="flex md:hidden items-center justify-center gap-3 mb-10">
            <img src="/plu-logo-circle.png" alt="PLU Logo" className="w-10 h-10 object-contain rounded-full bg-white" />
            <span className="text-2xl font-extrabold tracking-tight text-white">PLU MOBI</span>
          </div>

          <h2 className="text-3xl font-extrabold mb-2">Sign In</h2>
          <p className="text-[#A1A1AA] mb-8">Access your PLU Command Center.</p>
          
          <form onSubmit={handleLogin} className="space-y-5">
            
            <div>
              <label htmlFor="identifier" className="block text-[13px] font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                PC Number or Phone
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                <input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. PC-001 or +256700123456"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#27272A] bg-[#121212] text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                  disabled={busy}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="pin" className="block text-[13px] font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
                6-Digit PIN
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                <input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••••"
                  className="w-full pl-12 pr-12 py-4 rounded-xl border border-[#27272A] bg-[#121212] text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all font-mono tracking-widest text-lg"
                  disabled={busy}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white transition-colors"
                >
                  {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-[#A1A1AA] font-medium cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#FFD400] rounded" />
                Keep me signed in
              </label>
              <a href="/login/forgot-pin" className="text-sm font-bold text-[#FFD400] hover:underline">
                Forgot PIN?
              </a>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full h-14 rounded-xl bg-[#FFD400] text-black font-extrabold text-lg hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 disabled:opacity-50"
            >
              {busy ? "Signing in..." : "Sign In"}
              {!busy && <ArrowRight className="w-5 h-5" />}
            </button>

            <div className="text-center pt-6 mt-6 border-t border-[#27272A]">
              <span className="text-[15px] text-[#A1A1AA]">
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
      </div>

      {/* Footer */}
      <div className="hidden md:block absolute bottom-0 w-full bg-black/50 backdrop-blur-md border-t border-[#27272A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-xs text-[#71717A]">
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-white">Privacy</a>
            <a href="/terms" className="hover:text-white">Terms</a>
            <a href="/support" className="hover:text-white">Support</a>
          </div>
          <span>© 2026 Patriotic League of Uganda</span>
        </div>
      </div>
    </div>
  );
}
