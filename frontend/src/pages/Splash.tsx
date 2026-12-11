import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { LogIn, Eye, ArrowRight } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const login = useAuth((state: any) => state.login);
  
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && pin) {
      login({ name: "PLU Member", pcNumber: "PC-100019" });
      navigate("/dashboard");
    }
  };

  return (
    // Background with a beautiful dark gradient so the white card pops
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A1A1A] via-[#2A2A2A] to-black">
      
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-[#E5B800] opacity-10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] bg-[#E5B800] opacity-10 rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md px-6">
        
        {/* Main Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center">
          
          <img src="/plu-lion-logo.png" alt="PLU Logo" className="w-16 h-16 rounded-full mb-4 shadow-sm" />
          
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
          <p className="text-sm text-gray-500 mb-8">Sign in to PLU Mobi</p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
            
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">PHONE OR PC NUMBER</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0779... or PC-001"
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all placeholder-gray-400"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-700 tracking-wider">6-DIGIT PIN</label>
                <button type="button" className="text-xs font-bold text-gray-900 hover:underline">Forgot PIN?</button>
              </div>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••••"
                  maxLength={6}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all placeholder-gray-400 tracking-widest"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <Eye size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <input type="checkbox" id="keep" className="w-4 h-4 rounded border-gray-300 text-[#E5B800] focus:ring-[#E5B800]" />
              <label htmlFor="keep" className="text-sm text-gray-600">Keep me signed in</label>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-[#E5B800] text-black font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#d4a700] transition-colors shadow-md"
            >
              <LogIn size={18} />
              SIGN IN
            </button>

            {/* Large Corruption Button */}
            <button
              type="button"
              onClick={() => navigate("/corruption/report")}
              className="w-full mt-2 bg-red-50 border border-red-200 text-red-700 font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
            >
              REPORT CORRUPTION <ArrowRight size={16} />
            </button>

            <div className="text-center mt-2 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                New to PLU? <button type="button" onClick={() => alert("Registration coming soon")} className="text-gray-900 font-bold hover:underline">Create account</button>
              </p>
            </div>
          </form>
        </div>
        
        <p className="text-center text-xs text-white/50 mt-8 font-medium tracking-widest">2026 PATRIOTIC LEAGUE OF UGANDA</p>
      </div>
    </div>
  );
}
