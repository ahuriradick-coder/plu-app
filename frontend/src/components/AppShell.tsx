import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { Home, ShieldCheck, ThumbsUp, Calendar, AlertTriangle, Users, Bell, Settings, LogOut, ChevronRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import DarkModeToggle from "./DarkModeToggle";

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change (FIXED: useEffect not useState)
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Verify",    path: "/verify",    icon: ShieldCheck },
    { name: "Endorse",   path: "/endorse",   icon: ThumbsUp },
    { name: "Events",    path: "/events",    icon: Calendar },
    { name: "Report",    path: "/corruption/report", icon: AlertTriangle },
    { name: "Officers",  path: "/officers",  icon: Users },
  ];

  const linkBase = "flex items-center gap-3 px-4 py-3 rounded-control font-medium text-[15px] transition-all duration-200";
  const linkIdle = "text-muted hover:bg-surface-alt hover:text-text hover:translate-x-0.5";
  const linkActive = "bg-accent/10 text-accent font-semibold shadow-sm";

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col lg:flex-row relative">

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-border sticky top-0 h-screen p-4 shrink-0 z-40">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-3 px-2 mb-8 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-yellow to-brand-yellow/70 flex items-center justify-center shadow-lg shadow-brand-yellow/20 group-hover:shadow-brand-yellow/40 transition-all duration-300 group-hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-brand-black" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">PLU</span>
        </button>

        <nav className="flex-1 space-y-1">
          {navItems.map(it => {
            const active = location.pathname === it.path;
            return (
              <Link key={it.path} to={it.path} className={`${linkBase} ${active ? linkActive : linkIdle}`}>
                <it.icon className="w-[18px] h-[18px] shrink-0" />
                <span>{it.name}</span>
                {active && <ChevronRight className="w-4 h-4 ml-auto animate-pulse" />}
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-border space-y-1">
          <Link to="/notifications" className={`${linkBase} ${linkIdle}`}>
            <Bell className="w-[18px] h-[18px]" /> <span>Notifications</span>
          </Link>
          <Link to="/admin" className={`${linkBase} ${linkIdle}`}>
            <Settings className="w-[18px] h-[18px]" /> <span>Admin</span>
          </Link>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-muted font-medium">Theme</span>
            <DarkModeToggle />
          </div>
          <button onClick={() => navigate("/")} className={`${linkBase} text-error hover:bg-error/10 w-full mt-2`}>
            <LogOut className="w-[18px] h-[18px]" /> <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile top bar — frosted glass */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-border/50 h-16 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-yellow to-brand-yellow/70 flex items-center justify-center shadow-lg shadow-brand-yellow/20">
            <ShieldCheck className="w-4 h-4 text-brand-black" />
          </div>
          <span className="font-extrabold tracking-tight text-lg">PLU</span>
        </div>
        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <button 
            onClick={() => setMobileOpen(!mobileOpen)} 
            className="p-2 rounded-control bg-surface-alt text-text hover:bg-border transition-all duration-200 active:scale-95"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full-screen drawer — solid, animated */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-surface pt-20 px-4 pb-6 overflow-y-auto animate-fade-in">
          <nav className="space-y-2">
            {navItems.map(it => (
              <Link key={it.path} to={it.path} onClick={() => setMobileOpen(false)}
                className={`${linkBase} ${location.pathname === it.path ? linkActive : linkIdle} text-lg py-4`}>
                <it.icon className="w-6 h-6" /> <span>{it.name}</span>
              </Link>
            ))}
            
            <div className="pt-6 mt-6 border-t border-border space-y-2">
              <Link to="/notifications" onClick={() => setMobileOpen(false)} className={`${linkBase} ${linkIdle} text-lg py-4`}>
                <Bell className="w-6 h-6" /> <span>Notifications</span>
              </Link>
              <Link to="/admin" onClick={() => setMobileOpen(false)} className={`${linkBase} ${linkIdle} text-lg py-4`}>
                <Settings className="w-6 h-6" /> <span>Admin</span>
              </Link>
              <button onClick={() => { setMobileOpen(false); navigate("/"); }}
                className={`${linkBase} text-error hover:bg-error/10 w-full text-lg py-4`}>
                <LogOut className="w-6 h-6" /> <span>Sign out</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 flex flex-col pt-16 lg:pt-0 relative z-0">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 w-full animate-page-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
