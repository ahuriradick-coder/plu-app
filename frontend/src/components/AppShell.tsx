import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { Home, ShieldCheck, ThumbsUp, Calendar, Users, Bell, Settings, LogOut, Menu, X, ShieldAlert } from "lucide-react";
import { useState, useEffect } from "react";
import DarkModeToggle from "./DarkModeToggle";

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const primary = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Verify", path: "/verify", icon: ShieldCheck },
    { name: "Endorse", path: "/endorse", icon: ThumbsUp },
    { name: "Events", path: "/events", icon: Calendar },
    { name: "Officers", path: "/officers", icon: Users },
  ];
  const secondary = [
    { name: "Notifications", path: "/notifications", icon: Bell },
    { name: "Admin", path: "/admin", icon: Settings },
    { name: "Report", path: "/corruption/report", icon: ShieldAlert },
  ];
  const lb = "flex items-center gap-3 px-4 py-2.5 rounded-control font-medium text-[15px] transition-colors";
  const idle = "text-muted hover:bg-surface-alt hover:text-text";
  const active = "bg-accent text-[var(--plu-accent-contrast)] font-bold";

  return (
    <div className="min-h-screen bg-bg text-text flex">
      <aside className="hidden lg:flex flex-col w-64 bg-surface border-r border-border sticky top-0 h-screen p-4 shrink-0 z-40">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-3 px-2 mb-6">
          <div className="w-9 h-9 rounded-lg bg-brand-black flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-brand-yellow" /></div>
          <span className="text-lg font-extrabold">PLU</span>
        </button>
        <nav className="flex-1 space-y-1">{primary.map(it => (
          <Link key={it.path} to={it.path} className={`${lb} ${location.pathname === it.path ? active : idle}`}>
            <it.icon className="w-[18px] h-[18px] shrink-0" /><span>{it.name}</span>
          </Link>
        ))}</nav>
        <div className="pt-3 border-t border-border space-y-1">
          {secondary.map(it => (
            <Link key={it.path} to={it.path} className={`${lb} ${idle}`}><it.icon className="w-[18px] h-[18px]" /><span>{it.name}</span></Link>
          ))}
          <div className="flex items-center justify-between px-3 py-2"><span className="text-sm text-muted">Theme</span><DarkModeToggle /></div>
          <button onClick={() => navigate("/")} className={`${lb} text-error hover:bg-error/10 w-full`}><LogOut className="w-[18px] h-[18px]" /><span>Sign out</span></button>
        </div>
      </aside>

      <div className="lg:hidden fixed top-0 inset-x-0 z-40 bg-surface border-b border-border h-14 px-4 flex items-center justify-between">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-black flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-brand-yellow" /></div>
          <span className="font-extrabold">PLU</span>
        </button>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-control hover:bg-surface-alt">{menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
        </div>
      </div>

      <main className="flex-1 min-w-0 flex flex-col pt-14 lg:pt-0 pb-20 lg:pb-0">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full"><Outlet /></div>
      </main>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border h-16 flex">
        {primary.slice(0, 4).map(it => (
          <Link key={it.path} to={it.path} className={`flex-1 flex flex-col items-center justify-center gap-1 ${location.pathname === it.path ? "text-accent" : "text-muted"}`}>
            <it.icon className="w-5 h-5" /><span className="text-[10px] font-semibold">{it.name}</span>
          </Link>
        ))}
        <button onClick={() => setMenuOpen(true)} className="flex-1 flex flex-col items-center justify-center gap-1 text-muted"><Menu className="w-5 h-5" /><span className="text-[10px] font-semibold">More</span></button>
      </nav>

      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-bg animate-page-in">
          <div className="h-14 px-4 flex items-center justify-between border-b border-border bg-surface">
            <span className="font-extrabold">PLU</span>
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-control bg-surface-alt"><X className="w-5 h-5" /></button>
          </div>
          <div className="p-4 space-y-1">
            {[...primary, ...secondary].map(it => (
              <Link key={it.path} to={it.path} className={`${lb} ${location.pathname === it.path ? active : idle} py-3 text-base`}><it.icon className="w-5 h-5" /><span>{it.name}</span></Link>
            ))}
            <button onClick={() => navigate("/")} className={`${lb} text-error w-full py-3 text-base`}><LogOut className="w-5 h-5" /><span>Sign out</span></button>
          </div>
        </div>
      )}
    </div>
  );
}
