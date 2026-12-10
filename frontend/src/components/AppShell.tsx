import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { 
  Home, ShieldCheck, ThumbsUp, Calendar, AlertTriangle, 
  Users, Bell, Settings, LogOut, ChevronRight, Menu, X
} from "lucide-react";
import { useState } from "react";

export function AppShell({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Verify", path: "/verify", icon: ShieldCheck },
    { name: "Endorse", path: "/endorse", icon: ThumbsUp },
    { name: "Events", path: "/events", icon: Calendar },
    { name: "Report", path: "/corruption/report", icon: AlertTriangle },
    { name: "Officers", path: "/officers", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#FFD400] text-black flex">
      
      {/* DESKTOP SIDEBAR - WHITE */}
      <aside className="hidden lg:flex flex-col w-[280px] border-r border-black/10 sticky top-0 h-screen p-6 bg-white">
        <div className="flex items-center gap-3 mb-10 pl-2 cursor-pointer" onClick={() => navigate("/dashboard")}>
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-[#FFD400]" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-black">PLU</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? "bg-[#FFD400] text-black font-extrabold shadow-sm" 
                    : "text-black/70 hover:bg-black/5 hover:text-black font-bold"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-black" : ""}`} />
                <span className="text-[15px]">{item.name}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-black" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 pt-6 border-t border-black/10">
          <Link to="/notifications" className="flex items-center gap-4 px-4 py-3 rounded-xl text-black/70 hover:bg-black/5 hover:text-black font-bold transition-all">
            <Bell className="w-5 h-5" />
            <span className="text-[15px]">Notifications</span>
          </Link>
          <Link to="/admin" className="flex items-center gap-4 px-4 py-3 rounded-xl text-black/70 hover:bg-black/5 hover:text-black font-bold transition-all">
            <Settings className="w-5 h-5" />
            <span className="text-[15px]">Admin Panel</span>
          </Link>
          <button onClick={() => navigate("/")} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[#EF4444] hover:bg-[#EF4444]/10 font-bold transition-all">
            <LogOut className="w-5 h-5" />
            <span className="text-[15px]">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER - WHITE */}
      <div className="lg:hidden fixed top-0 w-full z-50 bg-white border-b border-black/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-[#FFD400]" />
          </div>
          <span className="text-xl font-extrabold text-black">PLU</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-black">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE DRAWER - WHITE */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-20 px-6 animate-in fade-in">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-4 px-4 py-4 rounded-xl text-black/70 hover:bg-[#FFD400]/20 hover:text-black font-bold"
              >
                <item.icon className="w-6 h-6" />
                <span className="text-lg">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* MAIN CONTENT AREA - YELLOW BG */}
      <main className="flex-1 lg:pl-[280px] pt-16 lg:pt-0 bg-[#FFD400]">
        <div className="max-w-7xl mx-auto min-h-screen text-black">
          {children || <Outlet />}
        </div>
      </main>

    </div>
  );
}
