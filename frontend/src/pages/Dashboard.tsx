import { useNavigate } from "react-router-dom";
import { 
  Shield, MapPin, TrendingUp, ShieldAlert, CheckCircle2, 
  ChevronRight, FileText, Users, Calendar, Award
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Command Center</h1>
          <p className="text-[#A1A1AA] mt-1">Welcome back, Administrator. Here is the national overview.</p>
        </div>
        <button 
          onClick={() => navigate("/report")}
          className="px-6 py-3 bg-[#EF4444] text-white font-bold rounded-xl hover:bg-[#DC2626] transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-900/20"
        >
          <ShieldAlert className="w-5 h-5" /> Report Corruption
        </button>
      </header>

      {/* CORE METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Cadres", value: "124,592", icon: Users, color: "#3B82F6", trend: "+12.5%" },
          { label: "Active Regions", value: "42 / 45", icon: MapPin, color: "#FFD400", trend: "93%" },
          { label: "Pending Reports", value: "18", icon: ShieldAlert, color: "#EF4444", trend: "Action needed" },
          { label: "Verified Members", value: "98,201", icon: CheckCircle2, color: "#10B981", trend: "+8.2%" },
        ].map((stat, i) => (
          <div key={i} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3F3F46] transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-md bg-[#1E1E1E] text-[#A1A1AA]">{stat.trend}</span>
            </div>
            <p className="text-[#A1A1AA] text-sm font-medium">{stat.label}</p>
            <p className="text-3xl font-extrabold text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: MEMBERSHIP CARD WIDGET */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#1E1E1E] to-[#0A0A0A] border border-[#FFD400]/30 rounded-2xl p-6 relative overflow-hidden group hover:border-[#FFD400] transition-all cursor-pointer" onClick={() => navigate("/my-card")}>
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield className="w-32 h-32 text-[#FFD400]" />
            </div>
            <h2 className="text-[#FFD400] font-bold text-xs tracking-wider uppercase mb-1">Patriotic League of Uganda</h2>
            <p className="text-white font-extrabold text-xl mb-6">Membership Card</p>
            
            <div className="space-y-4 relative z-10">
              <div>
                <p className="text-[10px] text-[#71717A] uppercase font-bold tracking-wider">Name</p>
                <p className="font-bold text-white">PLU System Administrator</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-[10px] text-[#71717A] uppercase font-bold tracking-wider">PC Number</p>
                  <p className="font-mono text-[#FFD400] font-bold">PC-100019</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#71717A] uppercase font-bold tracking-wider">Status</p>
                  <p className="text-[#10B981] font-bold text-sm">Verified</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#121212] border border-[#27272A] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#3B82F6]" /> Quick Actions
            </h3>
            <div className="space-y-2">
              {[
                { label: "Verify a Member", path: "/verify" },
                { label: "Bulk Import Cadres", path: "/admin/bulk-import" },
                { label: "View National Analytics", path: "/admin/analytics" },
              ].map((action, i) => (
                <button 
                  key={i} 
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#0A0A0A] border border-[#27272A] hover:border-[#FFD400] hover:bg-[#1E1E1E] transition-all group"
                >
                  <span className="text-sm font-bold text-[#A1A1AA] group-hover:text-white">{action.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#71717A] group-hover:text-[#FFD400]" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BROADCASTS */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">National Broadcasts</h2>
            <button className="text-sm text-[#FFD400] font-bold hover:underline">View All</button>
          </div>
          
          <div className="space-y-4">
            <div className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 border-l-4 border-l-[#FFD400] hover:bg-[#1E1E1E] transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-[#FFD400] uppercase tracking-wider bg-[#FFD400]/10 px-2 py-1 rounded">Directive</span>
                <span className="text-sm text-[#71717A]">Today, 08:00 AM</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">National Membership Drive Phase 2</h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
                All Regional Coordinators must submit their weekly registration numbers by Friday 5 PM. 
                The new digital verification system is now mandatory for all new cadres.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#FFD400] font-bold">
                Read Full Directive <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            <div className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 border-l-4 border-l-[#EF4444] hover:bg-[#1E1E1E] transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider bg-[#EF4444]/10 px-2 py-1 rounded">Security Alert</span>
                <span className="text-sm text-[#71717A]">Yesterday</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Update on Election Integrity Measures</h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
                A new task force has been deployed to the Eastern region to monitor electoral malpractice. 
                Members are urged to use the anonymous reporting tool.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#EF4444] font-bold">
                Go to Reporting Tool <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-[#121212] border border-[#27272A] rounded-2xl p-4 flex items-center gap-4 hover:border-[#FFD400] transition-colors cursor-pointer" onClick={() => navigate("/events")}>
              <div className="p-3 bg-[#F59E0B]/10 rounded-xl"><Calendar className="w-6 h-6 text-[#F59E0B]" /></div>
              <div>
                <p className="font-bold text-white">Upcoming Events</p>
                <p className="text-xs text-[#A1A1AA]">3 this week</p>
              </div>
            </div>
            <div className="bg-[#121212] border border-[#27272A] rounded-2xl p-4 flex items-center gap-4 hover:border-[#FFD400] transition-colors cursor-pointer" onClick={() => navigate("/rewards")}>
              <div className="p-3 bg-[#10B981]/10 rounded-xl"><Award className="w-6 h-6 text-[#10B981]" /></div>
              <div>
                <p className="font-bold text-white">Your Rewards</p>
                <p className="text-xs text-[#A1A1AA]">2,500 Points</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
