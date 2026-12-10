import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { Home, ShieldCheck, ThumbsUp, Calendar, AlertTriangle, Users, Bell, Settings, LogOut, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import DarkModeToggle from "./DarkModeToggle";

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close menu on route change
  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname]);

  const mainNav = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Verify",    path: "/verify",    icon: ShieldCheck },
    { name: "Endorse",   path: "/endorse",   icon: ThumbsUp },
    { name: "Events",    path: "/events",    icon: Calendar },
    { name: "Officers",  path: "/officers",  icon: Users },
  ];

  const linkBase = "flex items-center gap-3 px-4 py-3 rounded-control font-medium text-[15px] transition-all duration-200";
  const linkIdle = "text-muted hover:bg-surface-alt hover:text-text";
  const linkActive = "bg-accent text-[var(--plu-accent-contrast)] font-bold shadow-sm";

  return (
    <div className="min-h-screen bg-bg text-text flex">
      
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-border sticky top-0 h-screen p-4 shrink-0 z-40">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-3 px-2 mb-8 group">
          <div className="w-9 h-9 rounded-lg bg-brand-yellow flex items-center justify-center transition-transform group-hover:scale-105">
            <ShieldCheck className="w-5 h-5 text-brand-black" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">PLU</span>
        </button>

        <nav className="flex-1 space-y-1">
          {mainNav.map(it => {
            const active = location.pathname === it.path;
            return (
              <Link key={it.path} to={it.path} className={`${linkBase} ${active ? linkActive : linkIdle}`}>
                <it.icon className="w-[18px] h-[18px] shrink-0" />
                <span>{it.name}</span>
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

      {/* ================= MOBILE TOP BAR ================= */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-surface border-b border-border h-14 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2" onClick={() => navigate("/dashboard")}>
          <div className="w-8 h-8 rounded-lg bg-brand-yellow flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-brand-black" />
          </div>
          <span className="font-extrabold">PLU</span>
        </div>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-control hover:bg-surface-alt">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 min-w-0 flex flex-col pt-14 lg:pt-0 pb-20 lg:pb-0">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full animate-page-in">
          <Outlet />
        </div>
      </main>

      {/* ================= MOBILE BOTTOM NAVIGATION ================= */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border h-16 flex items-center justify-around pb-safe">
        {mainNav.slice(0, 4).map(it => {
          const active = location.pathname === it.path;
          return (
            <Link key={it.path} to={it.path} className={`flex flex-col items-center justify-center w-full h-full gap-1 ${active ? "text-accent" : "text-muted hover:text-text"}`}>
              <it.icon className={`w-5 h-5 ${active ? "stroke-[2.5px]" : ""}`} />
              <span className="text-[10px] font-medium">{it.name}</span>
            </Link>
          );
        })}
        <button onClick={() => setMobileMenuOpen(true)} className={`flex flex-col items-center justify-center w-full h-full gap-1 ${mobileMenuOpen ? "text-accent" : "text-muted"}`}>
          <Menu className="w-5 h-5" />
          <span className="text-[10px] font-medium">More</span>
        </button>
      </nav>

      {/* ================= MOBILE FULL MENU OVERLAY ================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-bg animate-fade-in flex flex-col">
          <div className="h-14 px-4 flex items-center justify-between border-b border-border bg-surface">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-yellow flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-brand-black" />
              </div>
              <span className="font-extrabold">PLU</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-control bg-surface-alt">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <Link to="/notifications" className={`${linkBase} ${linkIdle} text-lg`}>
              <Bell className="w-5 h-5" /> Notifications
            </Link>
            <Link to="/admin" className={`${linkBase} ${linkIdle} text-lg`}>
              <Settings className="w-5 h-5" /> Admin Panel
            </Link>
            <Link to="/corruption/report" className={`${linkBase} ${linkIdle} text-lg`}>
              <AlertTriangle className="w-5 h-5" /> Report Corruption
            </Link>
            <div className="pt-4 mt-4 border-t border-border">
              <button onClick={() => { setMobileMenuOpen(false); navigate("/"); }} className={`${linkBase} text-error hover:bg-error/10 w-full text-lg`}>
                <LogOut className="w-5 h-5" /> Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
