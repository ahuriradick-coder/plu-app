import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { LogIn, Eye } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const login = useAuth((state: any) => state.login);
  
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (phone && pin) {
      login({ name: "PLU Member", pcNumber: "PC-100019" });
      navigate("/dashboard");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: 'url("/splash/hero.jpg")' }}>
      
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div className="relative z-10 w-full max-w-md p-6">
        
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center">
          
          {/* Logo */}
          <img src="/plu-lion-logo.png" alt="PLU Logo" className="w-16 h-16 rounded-full mb-4 shadow-sm" />
          
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
          <p className="text-sm text-gray-500 mb-8">Sign in to PLU Mobi</p>

          <form onSubmit={handleLogin} className="w-full flex flex-col gap-5">
            
            {/* Phone Input */}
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

            {/* PIN Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-gray-700 tracking-wider">6-DIGIT PIN</label>
                <a href="#" className="text-xs font-bold text-gray-900 hover:underline">Forgot PIN?</a>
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

            {/* Keep me signed in */}
            <div className="flex items-center gap-2 mt-1">
              <input type="checkbox" id="keep" className="w-4 h-4 rounded border-gray-300 text-[#E5B800] focus:ring-[#E5B800]" />
              <label htmlFor="keep" className="text-sm text-gray-600">Keep me signed in</label>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full mt-2 bg-[#E5B800] text-black font-bold text-sm py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#d4a700] transition-colors shadow-md"
            >
              <LogIn size={18} />
              SIGN IN
            </button>

            {/* Create Account Link */}
            <div className="text-center mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-600">
                New to PLU? <button type="button" onClick={() => alert("Registration flow coming soon")} className="text-gray-900 font-bold hover:underline">Create account</button>
              </p>
            </div>
          </form>
        </div>
        
        {/* Footer */}
        <p className="text-center text-xs text-white/70 mt-8 font-medium">2026 PATRIOTIC LEAGUE OF UGANDA</p>
      </div>
    </div>
  );
}
