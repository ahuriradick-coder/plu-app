import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, ArrowRight, Lock, Phone, Eye, EyeOff, CheckCircle2, Users, MapPin, Activity, AlertCircle } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const [view, setView] = useState<"login" | "register">("login");
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [name, setName] = useState("");
  const [region, setRegion] = useState("Central");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Basic Validation
    if (phone.length < 10) {
      setError("Please enter a valid phone number or PC number.");
      return;
    }
    if (pin.length !== 6) {
      setError("PIN must be exactly 6 digits.");
      return;
    }

    setIsLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      navigate("/dashboard");
    }, 1500);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      if (name.length < 3) { setError("Please enter your full name."); return; }
      if (phone.length < 10) { setError("Please enter a valid phone number."); return; }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (pin.length !== 6) { setError("PIN must be exactly 6 digits."); return; }
      setStep(3);
      return;
    }

    if (step === 3) {
      setIsLoading(true);
      // Simulate API Registration
      setTimeout(() => {
        setIsLoading(false);
        navigate("/dashboard");
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-black text-white font-sans">
      
      {/* LEFT PANE: MUHOOZI BACKGROUND IMAGE + LIVE STATS */}
      <div 
        className="hidden md:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        style={{
          backgroundImage: 'url("/splash/mk-portrait.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      >
        {/* Dark gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#FFD400] rounded-xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-black" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">PLU</span>
          </div>
          <h1 className="text-5xl font-extrabold leading-tight mb-4 text-white">
            The digital home of the <br />
            <span className="text-[#FFD400]">Patriotic League.</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg max-w-md">
            Verify your membership, report corruption, endorse leaders, and track national progress securely.
          </p>
        </div>

        {/* LIVE STATS PANEL ON TOP OF IMAGE */}
        <div className="relative z-10 bg-black/60 backdrop-blur-md border border-[#27272A] p-6 rounded-2xl">
          <p className="text-[#FFD400] font-bold text-xs tracking-wider uppercase mb-4">Live National Overview</p>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="flex items-center gap-1 mb-1 text-[#A1A1AA]">
                <Users className="w-4 h-4" /> <span className="text-xs">Cadres</span>
              </div>
              <p className="text-2xl font-extrabold text-white">124K+</p>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1 text-[#A1A1AA]">
                <MapPin className="w-4 h-4" /> <span className="text-xs">Regions</span>
              </div>
              <p className="text-2xl font-extrabold text-white">42/45</p>
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1 text-[#A1A1AA]">
                <Activity className="w-4 h-4" /> <span className="text-xs">Verified</span>
              </div>
              <p className="text-2xl font-extrabold text-[#10B981]">98K</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANE: AUTH FORMS */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-20 bg-[#0A0A0A]">
        <div className="w-full max-w-md mx-auto">
          
          {/* Mobile Logo & Stats */}
          <div className="flex md:hidden flex-col items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#FFD400] rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">PLU</span>
            </div>
            <div className="flex gap-4 text-xs font-bold text-[#A1A1AA] bg-[#121212] px-4 py-2 rounded-full border border-[#27272A]">
              <span className="text-[#FFD400]">124K Cadres</span>
              <span>·</span>
              <span className="text-[#10B981]">98K Verified</span>
            </div>
          </div>

          {view === "login" ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-extrabold mb-2">Welcome back</h2>
              <p className="text-[#A1A1AA] mb-8">Sign in to access your Command Center.</p>
              
              {/* Error Message */}
              {error && (
                <div className="mb-5 p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#EF4444] font-medium">{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-[#A1A1AA] mb-2">Phone or PC Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                    <input 
                      type="text" 
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +256700000000"
                      className="w-full pl-12 pr-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#A1A1AA] mb-2">6-Digit PIN</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                    <input 
                      type={showPin ? "text" : "password"} 
                      required
                      maxLength={6}
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                      placeholder="••••••"
                      className="w-full pl-12 pr-12 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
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

                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full py-4 bg-[#FFD400] text-black font-extrabold rounded-xl hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Authenticating..." : "Sign In"}
                  {!isLoading && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-[#A1A1AA] text-sm">
                  Don't have an account?{" "}
                  <button onClick={() => { setView("register"); setStep(1); setError(""); }} className="text-[#FFD400] font-bold hover:underline">
                    Register Now
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-3xl font-extrabold">Create Account</h2>
                <span className="text-sm font-bold text-[#FFD400] bg-[#FFD400]/10 px-3 py-1 rounded-full">Step {step} of 3</span>
              </div>
              <p className="text-[#A1A1AA] mb-8">Join the Patriotic League of Uganda.</p>

              {/* Error Message */}
              {error && (
                <div className="mb-5 p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#EF4444] font-medium">{error}</span>
                </div>
              )}
              
              <form onSubmit={handleRegister} className="space-y-5">
                
                {step === 1 && (
                  <div className="space-y-5 animate-in fade-in">
                    <div>
                      <label className="block text-sm font-bold text-[#A1A1AA] mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#A1A1AA] mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
                        <input 
                          type="tel" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+256 700 000 000"
                          className="w-full pl-12 pr-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                        />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-4 bg-[#FFD400] text-black font-extrabold rounded-xl hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex justify-center items-center gap-2">
                      Continue <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5 animate-in fade-in">
                    <div>
                      <label className="block text-sm font-bold text-[#A1A1AA] mb-2">Select Region</label>
                      <select 
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full px-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                      >
                        <option value="Central">Central</option>
                        <option value="Eastern">Eastern</option>
                        <option value="Northern">Northern</option>
                        <option value="Western">Western</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#A1A1AA] mb-2">Create 6-Digit PIN</label>
                      <input 
                        type="password" 
                        required
                        maxLength={6}
                        value={pin}
                        onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                        placeholder="••••••"
                        className="w-full px-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => { setStep(1); setError(""); }} className="w-1/3 py-4 bg-[#121212] border border-[#27272A] text-white font-bold rounded-xl hover:bg-[#1E1E1E] active:scale-[0.98] transition-all">
                        Back
                      </button>
                      <button type="submit" className="w-2/3 py-4 bg-[#FFD400] text-black font-extrabold rounded-xl hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex justify-center items-center gap-2">
                        Continue <ArrowRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5 animate-in fade-in">
                    <div className="p-4 bg-[#121212] border border-[#27272A] rounded-xl">
                      <h3 className="font-bold text-white mb-2">Confirm Your Details</h3>
                      <p className="text-sm text-[#A1A1AA]">Name: <span className="text-white font-medium">{name}</span></p>
                      <p className="text-sm text-[#A1A1AA]">Phone: <span className="text-white font-medium">{phone}</span></p>
                      <p className="text-sm text-[#A1A1AA]">Region: <span className="text-white font-medium">{region}</span></p>
                    </div>
                    <div className="flex items-start gap-3">
                      <input type="checkbox" required className="mt-1 w-5 h-5 accent-[#FFD400]" />
                      <label className="text-sm text-[#A1A1AA]">
                        I agree to the <a href="/docs" className="text-[#FFD400] hover:underline">Terms of Service</a> and consent to data processing per the Uganda DPPA 2019.
                      </label>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => { setStep(2); setError(""); }} className="w-1/3 py-4 bg-[#121212] border border-[#27272A] text-white font-bold rounded-xl hover:bg-[#1E1E1E] active:scale-[0.98] transition-all">
                        Back
                      </button>
                      <button type="submit" disabled={isLoading} className="w-2/3 py-4 bg-[#FFD400] text-black font-extrabold rounded-xl hover:bg-[#E6BF00] active:scale-[0.98] transition-all flex justify-center items-center gap-2 disabled:opacity-50">
                        {isLoading ? "Creating..." : "Create Account"}
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <div className="mt-8 text-center">
                <p className="text-[#A1A1AA] text-sm">
                  Already have an account?{" "}
                  <button onClick={() => { setView("login"); setError(""); }} className="text-[#FFD400] font-bold hover:underline">
                    Sign In
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
