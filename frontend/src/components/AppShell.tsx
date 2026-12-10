import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import { FAB } from "./FAB";
import {
  Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal,
  BarChart3, Calendar, Users, FileText, Vote, BookOpen,
  HelpCircle, Menu, Plus, LogOut, Settings
} from "lucide-react";

const NAV_ITEMS = [
  { path: "/dashboard",         label: "Home",     icon: Home },
  { path: "/stats",             label: "Explore",  icon: Search },
  { path: "/notifications",     label: "Alerts",   icon: Bell },
  { path: "/corruption/report", label: "Report",   icon: FileText },
  { path: "/my-card",           label: "Profile",  icon: User },
];

const SIDEBAR_ITEMS = [
  { path: "/dashboard",         label: "Home",       icon: Home },
  { path: "/stats",             label: "Explore",    icon: Search },
  { path: "/notifications",     label: "Notifications", icon: Bell },
  { path: "/corruption/report", label: "Report",     icon: FileText },
  { path: "/corruption/track",  label: "Track",      icon: Bookmark },
  { path: "/events",            label: "Events",     icon: Calendar },
  { path: "/officers",          label: "Officers",   icon: Users },
  { path: "/elections",         label: "Elections",  icon: Vote },
  { path: "/docs",              label: "Docs",       icon: BookOpen },
  { path: "/faq",               label: "FAQ",        icon: HelpCircle },
  { path: "/my-card",           label: "Profile",    icon: User },
];

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isAuth = !!localStorage.getItem("token");

  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/85 dark:bg-black/85 backdrop-blur-xl border-b border-[#eff3f4] dark:border-[#2f3336]">
        <div className="flex items-center justify-between h-14 px-4">
          <button
            className="p-2 -ml-2 text-[#0f1419] dark:text-[#e7e9ea] rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            onClick={() => setDrawerOpen(true)}
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" strokeWidth={1.75} />
          </button>
          <Link to="/" className="text-xl font-bold text-[#0f1419] dark:text-[#e7e9ea]">
            PLU
          </Link>
          <div className="flex items-center gap-1">
            <DarkModeToggle />
          </div>
        </div>
      </header>

      {/* Desktop layout */}
      <div className="flex max-w-[1265px] mx-auto min-h-screen">
        {/* Left sidebar (X style) */}
        <aside className="hidden lg:flex lg:flex-col w-[275px] sticky top-0 h-screen px-3 py-2 border-r border-[#eff3f4] dark:border-[#2f3336]">
          {/* Logo */}
          <Link to="/" className="px-3 py-3 mb-2">
            <span className="text-2xl font-bold text-[#0f1419] dark:text-[#e7e9ea]">PLU</span>
          </Link>

          {/* Nav items */}
          {SIDEBAR_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`x-nav-item ${active ? "active" : ""}`}
              >
                <Icon className="w-7 h-7" strokeWidth={active ? 2.5 : 1.75} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* Post button */}
          <button
            onClick={() => navigate("/corruption/report")}
            className="btn btn-primary mt-4 w-full"
            style={{ height: "52px", fontSize: "17px", fontWeight: "700" }}
          >
            Post
          </button>

          {/* Profile at bottom */}
          <div className="mt-auto mb-3">
            <button
              onClick={() => navigate(isAuth ? "/my-card" : "/login")}
              className="flex items-center gap-3 p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5 w-full"
            >
              <div className="w-10 h-10 rounded-full bg-[#1d9bf0] flex items-center justify-center text-white font-bold">
                {isAuth ? "P" : "?"}
              </div>
              <div className="flex-1 text-left">
                <div className="text-[15px] font-bold text-[#0f1419] dark:text-[#e7e9ea]">
                  {isAuth ? "PLU Member" : "Sign In"}
                </div>
                <div className="text-[13px] text-[#71767b]">
                  {isAuth ? "@member" : "Click to login"}
                </div>
              </div>
              <MoreHorizontal className="w-5 h-5 text-[#71767b]" />
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 pb-20 lg:pb-0 border-r border-[#eff3f4] dark:border-[#2f3336]">
          <div className="page-wrap">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-white dark:bg-black shadow-2xl p-3 overflow-y-auto">
            <div className="px-3 py-3 mb-2 text-xl font-bold text-[#0f1419] dark:text-[#e7e9ea]">
              PLU
            </div>
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`x-nav-item ${active ? "active" : ""}`}
                >
                  <Icon className="w-6 h-6" strokeWidth={active ? 2.5 : 1.75} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              onClick={() => navigate("/corruption/report")}
              className="btn btn-primary mt-4 w-full"
              style={{ height: "52px" }}
            >
              Post
            </button>
          </div>
        </div>
      )}

      {/* Mobile bottom nav (X style) */}
      <nav className="lg:hidden x-bottom-nav">
        <div className="grid grid-cols-5 max-w-md mx-auto">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`x-bottom-nav-item ${active ? "active" : ""}`}
                aria-label={item.label}
              >
                <Icon className="w-6 h-6" strokeWidth={active ? 2.5 : 1.75} />
              </button>
            );
          })}
        </div>
      </nav>

      {/* FAB */}
      <FAB />
      {/* Footer with compliance links */}
      <footer className="lg:ml-[275px] border-t border-[#eff3f4] dark:border-[#2f3336] px-4 py-6 mt-8">
        <div className="flex flex-wrap items-center justify-center gap-4 text-[13px] text-[#71767b]">
          <Link to="/privacy/consent" className="hover:underline">Privacy</Link>
          <span>·</span>
          <Link to="/docs" className="hover:underline">Docs</Link>
          <span>·</span>
          <Link to="/faq" className="hover:underline">FAQ</Link>
          <span>·</span>
          <a href="mailto:support@plu.ug" className="hover:underline">Support</a>
        </div>
        <p className="text-center text-[12px] text-[#71767b] mt-3">
          © 2026 Patriotic League of Uganda
        </p>
      </footer>

    
    </div>
  );
}