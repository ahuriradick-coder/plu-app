import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  Home, ShieldCheck, ThumbsUp, Calendar, AlertTriangle,
  Users, Bell, Settings, LogOut, ChevronRight, Menu, X
} from "lucide-react";
import { useState } from "react";
import DarkModeToggle from "./DarkModeToggle";

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/dashboard",         icon: Home },
    { name: "Verify",    path: "/verify",            icon: ShieldCheck },
    { name: "Endorse",   path: "/endorse",           icon: ThumbsUp },
    { name: "Events",    path: "/events",            icon: Calendar },
    { name: "Report",    path: "/corruption/report", icon: AlertTriangle },
    { name: "Officers",  path: "/officers",          icon: Users },
  ];

  const linkBase   = "flex items-center gap-3 px-3 py-2.5 rounded-control font-medium text-[15px] transition-colors";
  const linkIdle   = "text-muted hover:bg-surface-alt hover:text-text";
  const linkActive = "bg-accent/10 text-accent font-semibold";

  return (
    <div className="min-h-screen bg-bg text-text flex">

      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-border sticky top-0 h-screen p-4">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-3 px-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-brand-yellow flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-brand-black" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">PLU</span>
        </button>

        <nav className="flex-1 space-y-1">
          {navItems.map(it => {
            const active = location.pathname === it.path;
            return (
              <Link key={it.path} to={it.path} className={`${linkBase} ${active ? linkActive : linkIdle}`}>
                <it.icon className="w-[18px] h-[18px] shrink-0" />
                <span>{it.name}</span>
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="pt-3 border-t border-border space-y-1">
          <Link to="/notifications" className={`${linkBase} ${linkIdle}`}>
            <Bell className="w-[18px] h-[18px]" /> <span>Notifications</span>
          </Link>
          <Link to="/admin" className={`${linkBase} ${linkIdle}`}>
            <Settings className="w-[18px] h-[18px]" /> <span>Admin</span>
          </Link>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-sm text-muted">Theme</span>
            <DarkModeToggle />
          </div>
          <button onClick={() => navigate("/")} className={`${linkBase} text-error hover:bg-error/10 w-full`}>
            <LogOut className="w-[18px] h-[18px]" /> <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 inset-x-0 z-50 bg-surface border-b border-border h-14 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-yellow flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-brand-black" />
          </div>
          <span className="font-extrabold">PLU</span>
        </div>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-control hover:bg-surface-alt"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-bg pt-16 px-4">
          <nav className="space-y-1">
            {navItems.map(it => (
              <Link key={it.path} to={it.path} onClick={() => setMobileOpen(false)}
                className={`${linkBase} ${location.pathname === it.path ? linkActive : linkIdle} py-3.5`}>
                <it.icon className="w-5 h-5" /> <span className="text-base">{it.name}</span>
              </Link>
            ))}
            <div className="pt-3 border-t border-border mt-3">
              <button onClick={() => { setMobileOpen(false); navigate("/"); }}
                className={`${linkBase} text-error w-full py-3.5`}>
                <LogOut className="w-5 h-5" /> <span>Sign out</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      <main className="flex-1 min-w-0">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 pt-20 lg:pt-8 pb-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
