import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import { FAB } from "./FAB";

const NAV = [
  { path: "/dashboard", label: "Home",     icon: "🏠" },
  { path: "/stats",     label: "Stats",    icon: "📊" },
  { path: "/corruption/report", label: "Report", icon: "📝" },
  { path: "/notifications", label: "Alerts", icon: "🔔" },
  { path: "/my-card",   label: "Me",       icon: "👤" },
];

const SIDEBAR = [
  { path: "/dashboard", label: "Dashboard",   icon: "🏠" },
  { path: "/stats",     label: "Live Stats",  icon: "📊" },
  { path: "/events",    label: "Events",      icon: "📅" },
  { path: "/officers",  label: "Officers",    icon: "👥" },
  { path: "/corruption/report", label: "Report", icon: "📝" },
  { path: "/corruption/track",  label: "Track",  icon: "📋" },
  { path: "/elections", label: "Elections",   icon: "🗳️" },
  { path: "/docs",      label: "Docs",        icon: "📚" },
  { path: "/faq",       label: "FAQ",         icon: "❓" },
];

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isAuth = !!localStorage.getItem("token");

  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))]">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setDrawerOpen(true)}
            aria-label="Menu"
          >
            <span className="text-xl">☰</span>
          </button>
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="text-xl">🏛️</span>
            <span>PLU</span>
          </Link>
          <div className="flex items-center gap-1">
            <DarkModeToggle />
            <button
              onClick={() => navigate(isAuth ? "/dashboard" : "/login")}
              className="btn-ghost text-sm"
            >
              {isAuth ? "Dashboard" : "Login"}
            </button>
          </div>
        </div>
      </header>

      <div className="flex max-w-6xl mx-auto">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex md:flex-col w-60 shrink-0 h-[calc(100vh-3.5rem)] sticky top-14 border-r border-gray-200 dark:border-slate-700 p-3 gap-1">
          {SIDEBAR.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${active ? "nav-item-active" : ""}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 pb-20 md:pb-6">
          <div className="page-wrap animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-slate-900 shadow-xl animate-slide-up p-4">
            <div className="font-bold text-lg mb-4 flex items-center gap-2">
              <span>🏛️</span> PLU
            </div>
            {SIDEBAR.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? "nav-item-active" : ""}`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile bottom tabs */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-gray-200 dark:border-slate-700">
        <div className="grid grid-cols-5">
          {NAV.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center py-2 text-[10px] font-medium transition-colors ${
                  active ? "text-brand-600" : "text-gray-500 dark:text-gray-400"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* FAB */}
      <FAB />
    </div>
  );
}