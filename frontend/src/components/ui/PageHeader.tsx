import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { User, ChevronLeft, LogOut, Sun, Moon, Menu } from "lucide-react";
import BottomNav from "../BottomNav";
import MoreDrawer from "../MoreDrawer";
import DarkModeToggle from "../DarkModeToggle";
import { useAuth } from "../../lib/auth";

const Y = "#FFD400";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const BG = "#F7F7F7";
const SURF = "#FFFFFF";

interface PageHeaderProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
  variant?: "user" | "admin";
}

function autoVariant(pathname: string): "user" | "admin" {
  if (pathname.startsWith("/admin") || pathname.startsWith("/staff")) return "admin";
  return "user";
}

export function PageHeader({ icon, title, description, actions, children, variant }: PageHeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const logout = useAuth((s: any) => s.logout);
  const v = variant || autoVariant(location.pathname);
  const isRoot = location.pathname === "/dashboard" || location.pathname === "/admin";

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: BG, fontFamily: "Inter, system-ui, sans-serif" }}>
      <header
        className="sticky top-0 z-30 w-full"
        style={{ background: SURF, borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="max-w-md mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2.5 min-w0">
            {!isRoot ? (
              <button
                onClick={() => navigate(-1)}
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: BG }}
                aria-label="Back"
              >
                <ChevronLeft className="w-5 h-5" style={{ color: INK }} />
              </button>
            ) : (
              <img src="/plu-logo-circle.png" alt="PLU" className="w-9 h-9 rounded-full object-cover shrink-0" />
            )}
            <div className="min-w-0 flex items-center gap-2">
              {icon && <div className="w-5 h-5 flex items-center justify-center" style={{ color: INK }}>{icon}</div>}
              <div className="min-w0">
                <p className="text-[13px] font-black leading-tight truncate" style={{ color: INK }}>{title}</p>
                {description && <p className="text-[10px] leading-tight truncate" style={{ color: MUTE }}>{description}</p>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDrawerOpen(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ background: BG }}
              aria-label="All pages"
            >
              <Menu className="w-4 h-4" style={{ color: INK }} />
            </button>
            {actions}
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: v === "admin" ? Y : BG }}
                aria-label="Menu"
              >
                <User className="w-4 h-4" style={{ color: INK }} />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-11 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden w-44 z-50">
                  <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-100">
                    <span className="text-xs font-bold text-gray-600">Theme</span>
                    <DarkModeToggle />
                  </div>
                  <button
                    onClick={() => { setMenuOpen(false); logout && logout(); navigate("/"); }}
                    className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="max-w-md mx-auto px-4 pt-4 pb-28">
          {children}
        </div>
      </main>

            <MoreDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <BottomNav variant={v} />
    </div>
  );
}





