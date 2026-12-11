import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { Home, ShieldCheck, ThumbsUp, Calendar, Users, Bell, Settings, LogOut, Menu, X, ShieldAlert } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import DarkModeToggle from "./DarkModeToggle";
import { useAuth } from "../lib/auth";
import { getUserRole, ROLE_HIERARCHY } from "./RoleGuard";

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { member } = useAuth() as any;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [menuOpen]);

  const primary = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Verify", path: "/verify", icon: ShieldCheck },
    { name: "Endorse", path: "/endorse", icon: ThumbsUp },
    { name: "Events", path: "/events", icon: Calendar },
    { name: "Officers", path: "/officers", icon: Users },
  ];
  
    const userRole = getUserRole(member);
  const isAdmin = ROLE_HIERARCHY[userRole] >= 80;
  const isReviewer = ROLE_HIERARCHY[userRole] >= 30;
  
  const secondary = [
    { name: "Notifications", path: "/notifications", icon: Bell },
    ...(isAdmin ? [{ name: "Admin", path: "/admin", icon: Settings }] : []),
    ...(isReviewer ? [{ name: "Review Queue", path: "/review", icon: ShieldAlert }] : []),
  ];

  const lb = "flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-[16px] transition-all duration-200";
  const idle = "text-gray-600 hover:bg-gray-100 hover:text-black";
  const active = "bg-[#FFC800] text-black shadow-sm";

  return (
    <div className="min-h-screen bg-bg text-text flex">
      
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 sticky top-0 h-screen p-4 shrink-0 z-40">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-3 px-2 mb-8 group">
          <img src="/plu-logo-circle.png" alt="PLU" className="w-9 h-9 rounded-lg object-contain" />
          <span className="text-lg font-black tracking-tight text-black">PLU</span>
        </button>

        <nav className="flex-1 space-y-1">
          {primary.map(it => (
            <Link key={it.path} to={it.path} className={`${lb} ${location.pathname === it.path ? active : idle}`}>
              <it.icon className="w-5 h-5 shrink-0" /><span>{it.name}</span>
            </Link>
          ))}
        </nav>

        <div className="pt-4 border-t border-gray-200 space-y-1">
          {secondary.map(it => (
            <Link key={it.path} to={it.path} className={`${lb} ${idle}`}>
              <it.icon className="w-5 h-5 shrink-0" /><span>{it.name}</span>
            </Link>
          ))}
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-gray-500 font-medium">Theme</span>
            <DarkModeToggle />
          </div>
          <button onClick={() => navigate("/")} className={`${lb} text-red-600 hover:bg-red-50 w-full`}>
            <LogOut className="w-5 h-5 shrink-0" /><span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* ================= MOBILE TOP BAR ================= */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-white border-b border-gray-200 h-16 px-4 flex items-center justify-between">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2">
          <img src="/plu-logo-circle.png" alt="PLU" className="w-8 h-8 rounded-lg object-contain" />
          <span className="font-black text-lg text-black">PLU</span>
        </button>
        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <button onClick={() => setMenuOpen(true)} className="p-2 rounded-xl bg-gray-100 text-black">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 min-w-0 flex flex-col pt-16 lg:pt-0 pb-20 lg:pb-0">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
          <Outlet />
        </div>
      </main>

      {/* ================= MOBILE BOTTOM NAV ================= */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 h-16 flex items-center justify-around">
        {primary.slice(0, 4).map(it => {
          const isActive = location.pathname === it.path;
          return (
            <Link key={it.path} to={it.path} className={`flex flex-col items-center justify-center w-full h-full gap-1 ${isActive ? "text-[#FFC800]" : "text-gray-500 hover:text-black"}`}>
              <it.icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : ""}`} />
              <span className="text-[10px] font-bold">{it.name}</span>
            </Link>
          );
        })}
        <button onClick={() => setMenuOpen(true)} className="flex flex-col items-center justify-center w-full h-full gap-1 text-gray-500 hover:text-black">
          <Menu className="w-5 h-5" /><span className="text-[10px] font-bold">More</span>
        </button>
      </nav>

      {/* ============================================================ */}
      {/* MOBILE FULL OVERLAY MENU — RENDERED VIA REACT PORTAL         */}
      {/* ============================================================ */}
      {menuOpen && createPortal(
        <div className="fixed inset-0 z-[99999] bg-white flex flex-col">
          {/* Gradient Header */}
          <div className="h-20 px-4 flex items-center justify-between shrink-0 relative overflow-hidden" style={{ background: "var(--plu-grad-hero)" }}>
            <div className="flex items-center gap-3 relative z-10">
              <img src="/plu-logo-circle.png" alt="PLU" className="w-10 h-10 rounded-xl object-contain" />
              <span className="font-black text-white text-xl tracking-tight">Menu</span>
            </div>
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-full bg-white/20 text-white backdrop-blur-sm relative z-10">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 pb-24 bg-white">
            <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-4 px-2 mt-2">Navigation</p>
            {[...primary, ...secondary].map(it => (
              <Link key={it.path} to={it.path} className={`${lb} ${location.pathname === it.path ? active : idle} text-lg py-4`}>
                <it.icon className="w-6 h-6" /><span>{it.name}</span>
              </Link>
            ))}
            
            <div className="pt-6 mt-6 border-t border-gray-200">
              <button onClick={() => navigate("/")} className={`${lb} text-red-600 hover:bg-red-50 w-full text-lg py-4`}>
                <LogOut className="w-6 h-6" /><span>Sign out</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}


