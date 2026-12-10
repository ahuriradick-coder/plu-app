import { Link } from "react-router-dom";
import { 
  Shield, MapPin, Phone, Activity, ShieldAlert, 
  Users, Calendar, CheckCircle2, ChevronRight, FileText, Settings
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pb-12">
      
      {/* TOP HEADER */}
      <header className="border-b border-[#333333] px-4 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#FFD400] flex items-center justify-center text-black font-bold text-xl">
              A
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-white">PLU System Administrator</h1>
              <p className="text-sm text-[#FFD400] font-bold tracking-wider">PC-100019 · SUPERADMIN</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/alerts" className="p-3 bg-[#16181c] border border-[#333333] rounded-full hover:bg-[#2f3336] transition-colors relative">
              <ShieldAlert className="w-5 h-5 text-[#FFD400]" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-[#f4212e] rounded-full border-2 border-black"></span>
            </Link>
            <Link to="/my-card" className="px-6 py-3 bg-[#FFD400] text-black font-bold rounded-full hover:bg-[#e6bf00] transition-colors">
              View Digital Card
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: MEMBER DETAILS */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* MEMBERSHIP CARD WIDGET */}
          <div className="bg-gradient-to-br from-[#16181c] to-black border border-[#FFD400]/30 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Shield className="w-32 h-32 text-[#FFD400]" />
            </div>
            <h2 className="text-[#FFD400] font-bold text-sm tracking-wider uppercase mb-1">Patriotic League of Uganda</h2>
            <p className="text-white font-extrabold text-xl mb-4">Membership Card</p>
            
            <div className="space-y-3 relative z-10">
              <div>
                <p className="text-xs text-[#71767b] uppercase">Name</p>
                <p className="font-bold text-white">PLU System Administrator</p>
              </div>
              <div>
                <p className="text-xs text-[#71767b] uppercase">PC Number</p>
                <p className="font-mono text-[#FFD400]">PC-100019</p>
              </div>
              <div>
                <p className="text-xs text-[#71767b] uppercase">Location</p>
                <p className="font-bold text-white">KAKYE, BIHABWE, MBARARA</p>
              </div>
              <div className="flex justify-between pt-2">
                <div>
                  <p className="text-xs text-[#71767b] uppercase">Issued</p>
                  <p className="text-sm text-white">08 Dec 2026</p>
                </div>
                <div>
                  <p className="text-xs text-[#71767b] uppercase">Expires</p>
                  <p className="text-sm text-white">08 Dec 2031</p>
                </div>
              </div>
            </div>
          </div>

          {/* MEMBER DETAILS WIDGET */}
          <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#1d9bf0]" /> Member Details
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-[#333333] pb-2">
                <span className="text-[#71767b]">Phone</span>
                <span className="text-white font-mono">+2560784349664</span>
              </div>
              <div className="flex justify-between border-b border-[#333333] pb-2">
                <span className="text-[#71767b]">Pathway</span>
                <span className="text-white">Uganda</span>
              </div>
              <div className="flex justify-between border-b border-[#333333] pb-2">
                <span className="text-[#71767b]">District</span>
                <span className="text-white">MBARARA</span>
              </div>
              <div className="flex justify-between border-b border-[#333333] pb-2">
                <span className="text-[#71767b]">Region</span>
                <span className="text-white">Western</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-[#71767b]">Member Since</span>
                <span className="text-white">08 Dec 2026</span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: QUICK ACTIONS & ACTIVITY */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* QUICK ACTIONS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <Link to="/verify" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#FFD400] transition-colors group">
              <CheckCircle2 className="w-8 h-8 text-[#00ba7c] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Verify</span>
            </Link>
            <Link to="/endorse" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#FFD400] transition-colors group">
              <Users className="w-8 h-8 text-[#1d9bf0] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Endorse</span>
            </Link>
            <Link to="/events" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#FFD400] transition-colors group">
              <Calendar className="w-8 h-8 text-[#ff7a00] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Events</span>
            </Link>
            <Link to="/report" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#f4212e] transition-colors group">
              <ShieldAlert className="w-8 h-8 text-[#f4212e] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Report</span>
            </Link>
            <Link to="/officers" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#FFD400] transition-colors group">
              <Shield className="w-8 h-8 text-[#7856ff] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Officers</span>
            </Link>
            <Link to="/admin" className="bg-[#16181c] border border-[#333333] p-4 rounded-xl flex flex-col items-center justify-center hover:border-[#FFD400] transition-colors group">
              <Settings className="w-8 h-8 text-[#71767b] mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white text-sm">Admin</span>
            </Link>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-[#16181c] border border-[#333333] rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#FFD400]" /> Recent Activity
            </h3>
            <div className="space-y-4">
              {[
                { action: "Signed in", time: "3m ago" },
                { action: "Signed in", time: "54m ago" },
                { action: "Signed in", time: "2h ago" },
                { action: "Signed in", time: "16h ago" },
                { action: "Signed in", time: "17h ago" },
              ].map((activity, i) => (
                <div key={i} className="flex justify-between items-center border-b border-[#333333] pb-2 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#00ba7c]"></div>
                    <span className="text-white text-sm">{activity.action}</span>
                  </div>
                  <span className="text-[#71767b] text-xs font-mono">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ADMIN PANEL LINK */}
          <div className="bg-[#FFD400]/10 border border-[#FFD400]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#FFD400]">Admin Panel Access</h3>
              <p className="text-sm text-[#FFD400]/70">You have SUPERADMIN privileges. Access the review queue and system settings.</p>
            </div>
            <Link to="/admin" className="px-6 py-3 bg-[#FFD400] text-black font-bold rounded-full hover:bg-[#e6bf00] transition-colors whitespace-nowrap flex items-center gap-2">
              Open Admin <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
