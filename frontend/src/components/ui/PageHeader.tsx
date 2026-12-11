import {  useState , useEffect } from "react";
import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { User, ChevronLeft, LogOut, Menu, Bell } from "lucide-react";

import MoreDrawer from "../MoreDrawer";
import DarkModeToggle from "../DarkModeToggle";
import { useAuth } from "../../lib/auth";

const Y = "#FFD400";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const BG = "#F7F7F7";
const SURF = "#FFFFFF";

interface Props {
  icon?: ReactNode;
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  variant?: "user" | "admin";
}

function autoVariant(p: string): "user" | "admin" {
  return p.startsWith("/admin") || p.startsWith("/staff") ? "admin" : "user";
}

export function PageHeader({
  icon, title, description, actions, children, variant }: Props) {
  useEffect(() => {
    const handleOpen = () => {
      const drawerBtn = document.querySelector('[data-drawer-trigger="true"]') as HTMLButtonElement;
      if (drawerBtn) drawerBtn.click();
    };
    window.addEventListener("open-more-drawer", handleOpen);
    return () => window.removeEventListener("open-more-drawer", handleOpen);
  }, []);
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [menuOpen, setMenuOpen] = useState(false);
  const logout = useAuth((s: any) => s.logout);
  const v = variant || autoVariant(location.pathname);
  // Force back button everywhere except main dashboard/admin roots
  const isRoot = location.pathname === "/dashboard" || location.pathname === "/admin";

  return (
    <>
      <header style={{ position: "sticky", top: 0, zIndex: 30, background: SURF, borderBottom: "1px solid " + BORDER, fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ maxWidth: 448, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", height: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            {!isRoot ? (
              <button onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: "50%", background: BG, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} aria-label="Back">
                <ChevronLeft style={{ width: 20, height: 20, color: INK }} />
              </button>
            ) : (
              <img src="/plu-lion-final.png" alt="PLU" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
            )}
            <div style={{ minWidth: 0, display: "flex", alignItems: "center", gap: 8 }}>
              {icon && <div style={{ width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", color: INK }}>{icon}</div>}
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 900, color: INK, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</p>
                {description && <p style={{ fontSize: 10, color: MUTE, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{description}</p>}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => setDrawerOpen(true)} data-drawer-trigger="true" style={{ width: 36, height: 36, borderRadius: "50%", background: BG, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} aria-label="All pages">
              <Menu style={{ width: 16, height: 16, color: INK }} />
            </button>
            {actions}
            <div style={{ position: "relative" }}>
              <button onClick={() => setMenuOpen(!menuOpen)} style={{ width: 36, height: 36, borderRadius: "50%", background: v === "admin" ? Y : BG, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} aria-label="Menu">
                <User style={{ width: 16, height: 16, color: INK }} />
              </button>
              {menuOpen && (
                <div style={{ position: "absolute", right: 0, top: 44, background: "white", border: "1px solid #E5E5E5", borderRadius: 12, boxShadow: "0 10px 25px rgba(0,0,0,0.15)", overflow: "hidden", width: 176, zIndex: 50 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderBottom: "1px solid #F0F0F0" }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#666" }}>Theme</span>
                    
        <div className="relative">
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-200" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
            )}
          </button>
          
          {/* Notification Dropdown */}
          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50 animate-fade-in-up">
              <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-sm">Notifications</h3>
                <button onClick={() => setUnreadCount(0)} className="text-xs text-blue-500 font-bold hover:underline">Mark all read</button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                <div className="p-4 border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer" onClick={() => setUnreadCount(0)}>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">New directive from National Office</p>
                  <p className="text-xs text-gray-500 mt-1">Posted 2 hours ago</p>
                </div>
                <div className="p-4 border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer" onClick={() => setUnreadCount(0)}>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">You earned 50 points</p>
                  <p className="text-xs text-gray-500 mt-1">Community Cleanup approved</p>
                </div>
                <div className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer" onClick={() => setUnreadCount(0)}>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">New Officer Appointed</p>
                  <p className="text-xs text-gray-500 mt-1">Okot Michael - Northern Region</p>
                </div>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-900/50 text-center">
                <button className="text-xs font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white">View All Notifications</button>
              </div>
            </div>
          )}
        </div>
    
        <DarkModeToggle />
                  </div>
                  <button onClick={() => { setMenuOpen(false); logout && logout(); navigate("/"); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", fontSize: 14, fontWeight: 700, color: "#dc2626", background: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}>
                    <LogOut style={{ width: 16, height: 16 }} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {children}
      <MoreDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      
    </>
  );
}




