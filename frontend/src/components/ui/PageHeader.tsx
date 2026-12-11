import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, User, ChevronLeft, LogOut, Menu } from "lucide-react";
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

interface Props {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  variant?: "user" | "admin";
}

function autoVariant(p: string): "user" | "admin" {
  return p.startsWith("/admin") || p.startsWith("/staff") ? "admin" : "user";
}

export function PageHeader({
  icon, title, description, actions, children, variant }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3); // Mock unread count
  const logout = useAuth((s: any) => s.logout);
  const v = variant || autoVariant(location.pathname);

  useEffect(() => {
    const handleOpen = () => {
      const drawerBtn = document.querySelector('[data-drawer-trigger="true"]') as HTMLButtonElement;
      if (drawerBtn) drawerBtn.click();
    };
    window.addEventListener("open-more-drawer", handleOpen);
    return () => window.removeEventListener("open-more-drawer", handleOpen);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: BG }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/50 px-4 h-16 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors">
            <ChevronLeft size={24} className="text-gray-900" />
          </button>
          <div>
            <h1 className="text-lg font-black text-gray-900 leading-tight">{title}</h1>
            {description && <p className="text-[11px] text-gray-500 font-medium">{description}</p>}
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          {/* Notification Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-700" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
              )}
            </button>
            
            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50 animate-fade-in-up">
                <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50/50">
                  <h3 className="font-bold text-sm text-gray-900">Notifications</h3>
                  <button onClick={() => setUnreadCount(0)} className="text-xs text-blue-600 font-bold hover:underline">Mark all read</button>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  <div className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => { setShowNotifs(false); setUnreadCount(0); }}>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0"><Bell size={14} className="text-red-600"/></div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Urgent: Security Alert</p>
                        <p className="text-xs text-gray-500 mt-0.5">New directive from National Office.</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => { setShowNotifs(false); setUnreadCount(0); }}>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0"><Bell size={14} className="text-yellow-600"/></div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">You earned 50 points</p>
                        <p className="text-xs text-gray-500 mt-0.5">Community Cleanup approved.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-gray-50 text-center">
                  <button onClick={() => { setShowNotifs(false); navigate("/notifications"); }} className="text-xs font-bold text-gray-700 hover:text-gray-900">View All Notifications →</button>
                </div>
              </div>
            )}
          </div>
          
          <DarkModeToggle />
          
          <button onClick={() => setMenuOpen(true)} className="p-2 -mr-2 rounded-full hover:bg-gray-100 transition-colors">
            <User size={20} className="text-gray-700" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      <BottomNav />
      <MoreDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
