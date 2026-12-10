import { Link } from "react-router-dom";
import { 
  Users, ShieldAlert, MapPin, TrendingUp, 
  CheckCircle2, ArrowRight, Shield, Activity, FileText
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pb-12">
      
      {/* TOP HEADER */}
      <header className="border-b border-[#333333] px-4 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-[#FFD400] flex items-center gap-2">
              <Shield className="w-8 h-8" /> PLU Command Center
            </h1>
            <p className="text-[#71767b] mt-1">Patriotic League of Uganda — National Overview</p>
          </div>
          <Link to="/report" className="px-6 py-3 bg-[#f4212e] text-white font-bold rounded-full hover:bg-red-700 transition-colors flex items-center gap-2 shadow-lg shadow-red-900/20">
            <ShieldAlert className="w-5 h-5" /> Report Corruption
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        
        {/* CORE METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#16181c] border border-[#333333] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <Users className="w-8 h-8 text-[#1d9bf0]" />
              <span className="text-xs font-bold text-[#00ba7c] bg-[#00ba7c]/10 px-2 py-1 rounded-full">+12% this month</span>
            </div>
            <p className="text-[#71767b] text-sm uppercase tracking-wider font-bold">Total Cadres</p>
            <p className="text-4xl font-extrabold text-white mt-1">124,592</p>
          </div>

          <div className="bg-[#16181c] border border-[#333333] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <MapPin className="w-8 h-8 text-[#FFD400]" />
            </div>
            <p className="text-[#71767b] text-sm uppercase tracking-wider font-bold">Active Regions</p>
            <p className="text-4xl font-extrabold text-white mt-1">42 / 45</p>
          </div>

          <div className="bg-[#16181c] border border-[#333333] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <ShieldAlert className="w-8 h-8 text-[#f4212e]" />
            </div>
            <p className="text-[#71767b] text-sm uppercase tracking-wider font-bold">Corruption Reports</p>
            <p className="text-4xl font-extrabold text-white mt-1">18 <span className="text-lg text-[#f4212e] font-normal">Pending</span></p>
          </div>

          <div className="bg-[#16181c] border border-[#333333] p-6 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#00ba7c]" />
            </div>
            <p className="text-[#71767b] text-sm uppercase tracking-wider font-bold">Verified Members</p>
            <p className="text-4xl font-extrabold text-white mt-1">98,201</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: MAIN ACTIONS & FEED */}
          <div className="lg:col-span-2 space-y-6">
            
            <h2 className="text-xl font-bold text-white border-b border-[#333333] pb-2">National Broadcasts</h2>
            
            {/* Broadcast Card 1 */}
            <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6 border-l-4 border-l-[#FFD400]">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[#FFD400] uppercase tracking-wider">Directive</span>
                <span className="text-sm text-[#71767b]">Today, 08:00 AM</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">National Membership Drive Phase 2</h3>
              <p className="text-[#d7dbdc] text-sm leading-relaxed mb-4">
                All Regional Coordinators must submit their weekly registration numbers by Friday 5 PM. 
                The new digital verification system is now mandatory for all new cadres.
              </p>
              <div className="flex items-center gap-2 text-sm text-[#1d9bf0] font-bold cursor-pointer hover:underline">
                Read Full Directive <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Broadcast Card 2 */}
            <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6 border-l-4 border-l-[#f4212e]">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[#f4212e] uppercase tracking-wider">Security Alert</span>
                <span className="text-sm text-[#71767b]">Yesterday</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Update on Election Integrity Measures</h3>
              <p className="text-[#d7dbdc] text-sm leading-relaxed mb-4">
                A new task force has been deployed to the Eastern region to monitor electoral malpractice. 
                Members are urged to use the anonymous reporting tool.
              </p>
              <Link to="/report" className="flex items-center gap-2 text-sm text-[#f4212e] font-bold hover:underline">
                Go to Reporting Tool <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: QUICK LINKS & STATUS */}
          <div className="space-y-6">
            
            <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#FFD400]" /> System Status
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-[#333333] pb-2">
                  <span className="text-sm text-[#d7dbdc]">Database Sync</span>
                  <span className="text-xs font-bold text-[#00ba7c] bg-[#00ba7c]/10 px-2 py-1 rounded-full">Online</span>
                </div>
                <div className="flex justify-between items-center border-b border-[#333333] pb-2">
                  <span className="text-sm text-[#d7dbdc]">SMS Gateway</span>
                  <span className="text-xs font-bold text-[#00ba7c] bg-[#00ba7c]/10 px-2 py-1 rounded-full">Active</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-sm text-[#d7dbdc]">Last API Check</span>
                  <span className="text-xs text-[#71767b]">2 mins ago</span>
                </div>
              </div>
            </div>

            <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#1d9bf0]" /> Quick Actions
              </h2>
              <div className="space-y-2">
                <Link to="/verify" className="block p-3 bg-black border border-[#333333] rounded-lg text-sm font-bold text-[#FFD400] hover:border-[#FFD400] transition-colors">
                  Verify a Member
                </Link>
                <Link to="/admin/bulk-import" className="block p-3 bg-black border border-[#333333] rounded-lg text-sm font-bold text-[#FFD400] hover:border-[#FFD400] transition-colors">
                  Bulk Import Cadres
                </Link>
                <Link to="/admin/analytics" className="block p-3 bg-black border border-[#333333] rounded-lg text-sm font-bold text-[#FFD400] hover:border-[#FFD400] transition-colors">
                  View National Analytics
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
