import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { PageHeader } from "../components/ui/PageHeader";
import { 
  AlertTriangle, ShieldCheck, User, Activity, Award, 
  MapPin, ChevronRight, FileWarning
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useAuth((state: any) => state.user);

  return (
    <PageHeader title="Home" description="PLU Dashboard">
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 animate-page-in">
        
        {/* HERO SECTION WITH CLEAR MUHOOZI IMAGE */}
        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden mb-6 shadow-xl border border-gray-200/20">
          {/* The Image */}
          <img 
            src="/splash/mk-portrait.jpg" 
            alt="Gen. Muhoozi" 
            className="absolute inset-0 w-full h-full object-cover object-top animate-ken-burns"
          />
          
          {/* Gradient Overlay (Only at the bottom) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <div className="flex items-center gap-2 mb-3">
              <img src="/plu-lion-logo.png" alt="PLU" className="w-8 h-8 rounded-full border border-[#E5B800]" />
              <div>
                <p className="text-[10px] font-bold text-[#E5B800] tracking-widest uppercase">Patriotic League</p>
                <p className="text-[9px] text-white/80 font-bold">One God · One People · One Army</p>
              </div>
            </div>
            
            <h1 className="text-3xl font-black text-white mb-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
              Welcome back, {user?.name?.split(" ")[0] || "PLU Member"}
            </h1>
            <p className="text-sm text-gray-100 mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] font-medium leading-relaxed">
              To mobilise Ugandans to fulfil their civic duties as citizens of this land, for the benefit of society as a whole.
            </p>

            {/* THE GLOWING RED ALARM BUTTON */}
            <button
              onClick={() => navigate("/corruption/report")}
              className="w-full flex items-center justify-center gap-3 py-4 bg-red-600 text-white font-black font-bold text-sm rounded-xl shadow-[0_0_30px_rgba(220,38,38,0.8)] border border-red-500 animate-pulse transition-transform hover:scale-[1.02] mb-3"
            >
              <AlertTriangle size={20} />
              REPORT CORRUPTION
            </button>

            {/* Verify Member Button */}
            <button
              onClick={() => navigate("/verify")}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black font-bold text-sm rounded-xl shadow-lg hover:bg-gray-100 transition-colors"
            >
              <ShieldCheck size={18} />
              Verify Member
            </button>
          </div>
        </div>

        {/* QUICK STATS / ACTIONS */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button onClick={() => navigate("/dashboard")} className="flex flex-col items-start p-4 bg-surface border border-border rounded-xl hover:shadow-md transition-shadow">
            <Activity className="w-5 h-5 text-[#E5B800] mb-2" />
            <span className="text-lg font-black text-text">4</span>
            <span className="text-xs text-muted">Active Reports</span>
          </button>
          <button onClick={() => navigate("/settings")} className="flex flex-col items-start p-4 bg-surface border border-border rounded-xl hover:shadow-md transition-shadow">
            <User className="w-5 h-5 text-[#E5B800] mb-2" />
            <span className="text-lg font-black text-text">Profile</span>
            <span className="text-xs text-muted">Manage Account</span>
          </button>
        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-surface border border-border rounded-xl p-4 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-text">Recent Activity</h3>
            <span className="text-xs text-[#E5B800] font-bold">View All</span>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center shrink-0"><ShieldCheck size={14} className="text-green-600" /></div>
              <div><p className="text-sm font-medium text-text">You verified 3 members today</p><p className="text-xs text-muted">2 hours ago</p></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-50 flex items-center justify-center shrink-0"><Award size={14} className="text-yellow-600" /></div>
              <div><p className="text-sm font-medium text-text">New directive from National Office</p><p className="text-xs text-muted">8 hours ago</p></div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0"><FileWarning size={14} className="text-blue-600" /></div>
              <div><p className="text-sm font-medium text-text">2 photos awaiting your review</p><p className="text-xs text-muted">1 day ago</p></div>
            </div>
          </div>
        </div>

        {/* UPCOMING EVENTS */}
        <div className="bg-surface border border-border rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-text">Upcoming Events</h3>
            <span className="text-xs text-[#E5B800] font-bold">3 this week</span>
          </div>
          <button className="w-full flex items-center justify-between p-3 bg-surface-alt rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E5B800]/20 flex items-center justify-center"><MapPin size={18} className="text-[#E5B800]" /></div>
              <div className="text-left">
                <p className="text-sm font-bold text-text">National Membership Drive</p>
                <p className="text-xs text-muted">Kampala · Tomorrow 08:00</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-muted" />
          </button>
        </div>

      </div>
    
      <style>{`
        @keyframes kenBurnsEffect {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.08) translate(-1%, -1%); }
          100% { transform: scale(1) translate(0, 0); }
        }
        .animate-ken-burns {
          animation: kenBurnsEffect 20s ease-in-out infinite alternate;
        }
      `}</style>

    </PageHeader>
  );
}

