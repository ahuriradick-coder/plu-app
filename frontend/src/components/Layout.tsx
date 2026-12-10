import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { Home, ShieldCheck, Users, Calendar, AlertTriangle, Bell, LogOut, Settings, FileText, Scale, Search } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import LangSwitch from "./LangSwitch";

export default function Layout() {
  const { member, logout } = useAuth() as any;
  const nav = useNavigate();
  const loc = useLocation();
  if (!member) { nav("/login"); return null; }

  const isActive = (path: string) => loc.pathname === path;
  const NavLink = ({ to, icon: Icon, label }: any) => (
    <button onClick={() => nav(to)} className={`flex flex-col items-center justify-center w-full py-3 text-xs font-semibold transition-colors ${isActive(to) ? "text-ink-900" : "text-ink-400 hover:text-ink-900"}`}>
      <Icon className="w-5 h-5 mb-1" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-ink-50 pb-20">
      <header className="bg-white border-b border-ink-100 px-4 py-3 sticky top-0 z-20">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/plu-logo-96.png" alt="PLU" className="w-8 h-8 rounded-full" />
            <div>
              <h1 className="font-bold text-ink-900 text-sm leading-tight">{member.name}</h1>
              <p className="text-xs text-ink-500">{member.pcNumber}</p>
            </div>
          </div>
          <button onClick={() => nav("/notifications")} className="relative p-2 text-ink-500 hover:text-ink-900">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-plu-red rounded-full"></span>
          </button>
        </div>
        <DarkModeToggle />
        <LangSwitch />
      </header>

      <main className="max-w-2xl mx-auto p-4"><Outlet /></main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-ink-100 flex justify-around z-30">
        <NavLink to="/dashboard" icon={Home} label="Home" />
        <NavLink to="/verify" icon={Search} label="Verify" />
        <NavLink to="/endorse" icon={ShieldCheck} label="Endorse" />
        <NavLink to="/events" icon={Calendar} label="Events" />
        <NavLink to="/corruption/report" icon={AlertTriangle} label="Report" />
      </nav>
    </div>
  );
}
