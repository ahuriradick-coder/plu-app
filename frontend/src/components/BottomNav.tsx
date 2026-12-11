import { useLocation, useNavigate } from "react-router-dom";
import { Home, Wallet, Shield, Users, CheckSquare, Menu } from "lucide-react";
import { useRole } from "../lib/useRole";
import { useAuth } from "../lib/auth";

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useRole();
  
  // Safely check auth state (handles Zustand, Context, or standard state)
  const auth = useAuth();
  const user = auth?.user || (auth as any)?.state?.user;

  // 1. ABSOLUTE HIDE: If we are on the root path (Splash/Login), NEVER render.
  if (location.pathname === "/" || location.pathname === "/login" || location.pathname === "/splash") {
    return null;
  }

  // 2. ABSOLUTE HIDE: If there is no user logged in, NEVER render.
  if (!user) {
    return null;
  }

  const tabs = [
    { label: "Home", path: "/dashboard", icon: Home },
    { label: "Wallet", path: "/wallet", icon: Wallet },
    isAdmin 
      ? { label: "Admin", path: "/admin", icon: Shield }
      : { label: "Members", path: "/members", icon: Users },
    { label: "Approvals", path: "/admin/approvals", icon: CheckSquare },
    { label: "More", path: "#", icon: Menu, isDrawer: true }
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-[99999] bg-white/90 backdrop-blur-lg border-t border-gray-200/50 flex justify-around items-center"
      style={{ 
        height: "64px", 
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.03)"
      }}
    >
      {tabs.map((tab) => {
        const isActive = !tab.isDrawer && (
          location.pathname === tab.path || 
          (tab.path !== '/dashboard' && location.pathname.startsWith(tab.path))
        );
        const Icon = tab.icon;

        return (
          <button
            key={tab.label}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 ${
              isActive ? "text-black" : "text-gray-400 hover:text-gray-600"
            }`}
            onClick={() => {
              if (tab.isDrawer) {
                window.dispatchEvent(new Event("open-more-drawer"));
              } else {
                navigate(tab.path);
              }
            }}
          >
            <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${isActive ? "bg-[#FFD400]/20 scale-105" : "scale-100"}`}>
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-[2px]"}`} />
              {isActive && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#FFD400] shadow-sm" />
              )}
            </div>
            <span className={`text-[10px] tracking-wide ${isActive ? "font-bold text-black" : "font-medium"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
