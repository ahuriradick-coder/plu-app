import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { 
  ArrowRight, Camera, MapPin, User, Lock, Phone, 
  ChevronLeft, CheckCircle2, Globe
} from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();
  const login = useAuth((state: any) => state.login);
  
  const [view, setView] = useState<"login" | "register">("login");
  const [step, setStep] = useState(1);
  
  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [sex, setSex] = useState("");
  const [age, setAge] = useState("18");
  const [pathway, setPathway] = useState("Uganda");
  const [region, setRegion] = useState("");
  const [district, setDistrict] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && pin) {
      login({ name: "PLU Member", pcNumber: "PC-100019" }); // Mock login
      navigate("/dashboard");
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleRegisterComplete = () => {
    login({ name: name || "New Member", pcNumber: "PC-NEW-001" });
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-black overflow-x-hidden">
      
      {/* 1. HERO IMAGE SECTION */}
      <div 
        className="relative w-full h-[35vh] shrink-0"
        style={{
          backgroundImage: 'url("/splash/hero.jpg")', // Make sure you have this image in public/splash
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute bottom-4 left-0 right-0 text-center z-10">
          <img src="/plu-lion-logo.png" alt="PLU" className="w-16 h-16 mx-auto rounded-full border-2 border-[#E5B800] mb-2" />
          <h1 className="text-white text-2xl font-black tracking-tight">PLU Mobi</h1>
          <p className="text-[#E5B800] text-xs font-bold tracking-widest uppercase">One God · One People · One Army</p>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex-1 -mt-6 relative z-20 w-full max-w-md mx-auto px-4 pb-10">
        
        <div className="bg-[#1A1A1A] rounded-3xl p-6 shadow-2xl border border-white/10">
          
          {/* ================= LOGIN VIEW ================= */}
          {view === "login" && (
            <div className="animate-fade-in-up">
              <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
              <p className="text-sm text-gray-400 mb-6">Sign in to your PLU account</p>
              
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 mb-1 block">PHONE OR PC NUMBER</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="text" value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+256 700 000 000"
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-[#E5B800]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 mb-1 block">6-DIGIT PIN</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="password" value={pin} onChange={(e) => setPin(e.target.value)}
                      placeholder="••••••" maxLength={6}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-[#E5B800]"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 mt-2 bg-[#E5B800] text-black font-black text-lg rounded-xl hover:scale-[1.02] transition-transform flex justify-center items-center gap-2">
                  SIGN IN <ArrowRight size={20} />
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-400">
                  Don't have an account?{" "}
                  <button onClick={() => setView("register")} className="text-[#E5B800] font-bold hover:underline">
                    Create Account
                  </button>
                </p>
              </div>
            </div>
          )}

          {/* ================= REGISTER VIEW (MULTI-STEP) ================= */}
          {view === "register" && (
            <div className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-6">
                <button onClick={() => { setView("login"); setStep(1); }} className="text-gray-400 hover:text-white flex items-center gap-1 text-sm">
                  <ChevronLeft size={16} /> Back
                </button>
                <div className="flex gap-1">
                  {[1, 2, 3].map(s => (
                    <div key={s} className={`h-1.5 w-8 rounded-full ${step >= s ? 'bg-[#E5B800]' : 'bg-white/20'}`} />
                  ))}
                </div>
              </div>

              {/* STEP 1: Basic Info */}
              {step === 1 && (
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold text-white mb-2">Personal Details</h2>
                  <div>
                    <label className="text-xs font-bold text-gray-400 mb-1 block">FULL NAME</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="w-full p-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-[#E5B800]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 mb-1 block">PHONE NUMBER</label>
                    <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+256 700 000 000" className="w-full p-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-[#E5B800]" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 mb-1 block">6-DIGIT PIN</label>
                    <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="Choose a 6-digit PIN" maxLength={6} className="w-full p-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-[#E5B800]" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-gray-400 mb-1 block">SEX</label>
                      <select value={sex} onChange={(e) => setSex(e.target.value)} className="w-full p-4 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-[#E5B800] appearance-none">
                        <option value="">Select</option>
                        <option value="M">Male</option>
                        <option value="F">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 mb-1 block">AGE</label>
                      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" className="w-full p-4 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-[#E5B800]" />
                    </div>
                  </div>
                  <button onClick={nextStep} className="w-full py-4 mt-2 bg-[#E5B800] text-black font-black text-lg rounded-xl flex justify-center items-center gap-2">
                    NEXT: PATHWAY <ArrowRight size={20} />
                  </button>
                </div>
              )}

              {/* STEP 2: Pathway & Region */}
              {step === 2 && (
                <div className="flex flex-col gap-4">
                  <h2 className="text-xl font-bold text-white mb-2">Pathway & Location</h2>
                  
                  <div>
                    <label className="text-xs font-bold text-gray-400 mb-1 block">PATHWAY</label>
                    <div className="flex gap-2">
                      {["Uganda", "Diaspora"].map(p => (
                        <button key={p} onClick={() => setPathway(p)} className={`flex-1 py-3 rounded-xl font-bold border ${pathway === p ? 'bg-[#E5B800] text-black border-[#E5B800]' : 'bg-transparent text-gray-400 border-white/10'}`}>{p}</button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2">
                    <label className="text-xs font-bold text-gray-400 mb-2 block flex items-center gap-1"><MapPin size={14}/> SELECT REGION</label>
                    <div className="flex flex-col gap-2">
                      {[
                        { name: "Central", count: "27 districts" },
                        { name: "Eastern", count: "40 districts" },
                        { name: "Northern", count: "40 districts" },
                        { name: "Western", count: "38 districts" }
                      ].map(r => (
                        <button key={r.name} onClick={() => setRegion(r.name)} className={`flex items-center justify-between p-4 rounded-xl border ${region === r.name ? 'bg-[#E5B800]/10 border-[#E5B800] text-[#E5B800]' : 'bg-black/50 border-white/10 text-white'}`}>
                          <span className="font-bold">{r.name}</span>
                          <span className="text-xs opacity-70">{r.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button onClick={prevStep} className="w-1/3 py-4 bg-transparent border border-white/10 text-white font-bold rounded-xl">Back</button>
                    <button onClick={nextStep} disabled={!region} className={`w-2/3 py-4 font-black text-lg rounded-xl flex justify-center items-center gap-2 ${region ? 'bg-[#E5B800] text-black' : 'bg-white/10 text-gray-500'}`}>
                      NEXT: SELFIE <Camera size={20} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Selfie */}
              {step === 3 && (
                <div className="flex flex-col gap-4 text-center">
                  <h2 className="text-xl font-bold text-white mb-2">Verify Identity</h2>
                  <p className="text-sm text-gray-400 mb-4">Take a clear selfie to verify you are a real person.</p>
                  
                  <div className="w-40 h-40 mx-auto border-4 border-dashed border-[#E5B800]/50 rounded-full mb-6 flex items-center justify-center bg-black/50 relative overflow-hidden">
                    <Camera size={60} className="text-[#E5B800]/50" />
                  </div>

                  <button onClick={handleRegisterComplete} className="w-full py-4 bg-[#E5B800] text-black font-black text-lg rounded-xl">
                    TAKE SELFIE & FINISH
                  </button>
                  <button onClick={prevStep} className="w-full py-3 text-gray-400 text-sm font-bold hover:text-white">Go Back</button>
                </div>
              )}
            </div>
          )}
        </div>
        
        <p className="text-center text-xs text-gray-500 mt-8">© 2026 Patriotic League of Uganda</p>
      </div>
    </div>
  );
}
