import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { LogIn, Eye, ArrowRight, ShieldCheck } from "lucide-react";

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
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center" style={{ backgroundImage: 'url("/splash/hero.jpg")' }}>
      
      {/* 1. THE FIX: DARK GRADIENT OVERLAY */}
      {/* This darkens the image significantly so white text is perfectly readable */}
      <div className="absolute inset-0 bg-black/70 bg-gradient-to-t from-black via-black/60 to-black/40 z-0" />

      <div className="relative z-10 w-full max-w-md p-6 flex flex-col items-center">
        
        {/* Header Text - Now perfectly readable against the dark overlay */}
        <div className="text-center mb-8">
          <img src="/plu-lion-logo.png" alt="PLU Logo" className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-[#E5B800] shadow-xl" />
          <h1 className="text-3xl font-black text-white tracking-tight">Patriotic League</h1>
          <p className="text-[#E5B800] text-sm font-bold tracking-widest uppercase mt-1">One God · One People · One Army</p>
          <p className="text-gray-300 text-sm mt-4 max-w-xs mx-auto leading-relaxed">
            To mobilise Ugandans to fulfil their civic duties as citizens of this land, for the benefit of society as a whole.
          </p>
        </div>

        {/* Main Login Card - White Background */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-sm text-gray-500 mb-6">Sign in to PLU Mobi</p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            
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

            {/* Action Buttons in the Card */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              <button
                type="button"
                onClick={() => navigate("/corruption/report")}
                className="flex items-center justify-center gap-2 py-3 bg-red-50 text-red-700 font-bold text-xs rounded-xl hover:bg-red-100 transition-colors border border-red-100"
              >
                Report Corruption
              </button>
              <button
                type="button"
                onClick={() => navigate("/verify")}
                className="flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 font-bold text-xs rounded-xl hover:bg-blue-100 transition-colors border border-blue-100"
              >
                <ShieldCheck size={16} /> Verify Member
              </button>
            </div>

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
