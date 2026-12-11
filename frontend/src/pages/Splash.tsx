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
    <div 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ 
        // Using the local path that was working in your screenshot
        backgroundImage: `url('/splash/muhoozi-bg.jpg')`, 
        backgroundColor: "#E5E5E5" 
      }}
    >
      
      {/* Main Login Card - Exact match to the screenshot */}
      <div className="relative z-10 w-full max-w-[420px] p-4">
        
        <div className="bg-white rounded-[24px] shadow-2xl p-8 flex flex-col items-center">
          
          {/* Logo */}
          <img src="/plu-lion-logo.png" alt="PLU Logo" className="w-16 h-16 rounded-full mb-4 shadow-sm" />
          
          <h1 className="text-[28px] font-black text-gray-900 mb-1">Welcome back</h1>
          <p className="text-[15px] text-gray-500 mb-8">Sign in to PLU Mobi</p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
            
            {/* Phone Input */}
            <div>
              <label className="block text-[13px] font-bold text-gray-900 tracking-wide mb-2 uppercase">Phone or PC Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0779... or PC-001"
                className="w-full bg-[#F9F9F9] border border-gray-200 text-gray-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all placeholder-gray-400 font-medium"
              />
            </div>

            {/* PIN Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-[13px] font-bold text-gray-900 tracking-wide uppercase">6-Digit PIN</label>
                <a href="#" className="text-[13px] font-bold text-gray-900 hover:underline">Forgot PIN?</a>
              </div>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••••"
                  maxLength={6}
                  className="w-full bg-[#F9F9F9] border border-gray-200 text-gray-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#E5B800] transition-all placeholder-gray-400 tracking-[0.3em] font-black"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <Eye size={20} />
                </button>
              </div>
            </div>

            {/* Keep me signed in */}
            <div className="flex items-center gap-2 mt-1">
              <input type="checkbox" id="keep" className="w-5 h-5 rounded border-gray-300 text-[#E5B800] focus:ring-[#E5B800]" />
              <label htmlFor="keep" className="text-[15px] text-gray-600">Keep me signed in</label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full mt-2 bg-[#E5B800] text-black font-black text-[16px] py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#d4a700] transition-colors shadow-sm tracking-wide"
            >
              <LogIn size={20} />
              SIGN IN
            </button>

            {/* Create Account Link */}
            <div className="text-center mt-3">
              <p className="text-[15px] text-gray-600">
                New to PLU? <button type="button" onClick={() => alert("Registration coming soon")} className="text-gray-900 font-bold hover:underline">Create account →</button>
              </p>
            </div>
          </form>
        </div>
        
        {/* Footer Text outside card */}
        <p className="text-center text-[12px] text-white font-bold tracking-widest mt-6 drop-shadow-md">2026 PATRIOTIC LEAGUE OF UGANDA</p>
      </div>
    </div>
  );
}
