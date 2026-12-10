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
    <div className="min-h-screen bg-black text-white flex">
      
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-[280px] border-r border-[#27272A] sticky top-0 h-screen p-6 bg-[#0A0A0A]">
        <div className="flex items-center gap-3 mb-10 pl-2 cursor-pointer" onClick={() => navigate("/dashboard")}>
          <div className="w-10 h-10 bg-[#FFD400] rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">PLU</span>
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
                    ? "bg-[#FFD400]/10 text-[#FFD400] font-bold" 
                    : "text-[#A1A1AA] hover:bg-[#1E1E1E] hover:text-white font-medium"
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? "text-[#FFD400]" : ""}`} />
                <span className="text-[15px]">{item.name}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-[#FFD400]" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2 pt-6 border-t border-[#27272A]">
          <Link to="/notifications" className="flex items-center gap-4 px-4 py-3 rounded-xl text-[#A1A1AA] hover:bg-[#1E1E1E] transition-all">
            <Bell className="w-5 h-5" />
            <span className="text-[15px]">Notifications</span>
          </Link>
          <Link to="/admin" className="flex items-center gap-4 px-4 py-3 rounded-xl text-[#A1A1AA] hover:bg-[#1E1E1E] transition-all">
            <Settings className="w-5 h-5" />
            <span className="text-[15px]">Admin Panel</span>
          </Link>
          <button onClick={() => navigate("/")} className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[#EF4444] hover:bg-[#EF4444]/10 transition-all">
            <LogOut className="w-5 h-5" />
            <span className="text-[15px]">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER & MENU */}
      <div className="lg:hidden fixed top-0 w-full z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#27272A] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD400] rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-extrabold text-white">PLU</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/95 pt-20 px-6 animate-in fade-in">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-4 px-4 py-4 rounded-xl text-[#A1A1AA] hover:bg-[#1E1E1E] hover:text-white font-medium"
              >
                <item.icon className="w-6 h-6" />
                <span className="text-lg">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 lg:pl-[280px] pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto min-h-screen">
          {children || <Outlet />}
        </div>
      </main>

    </div>
  );
}
