import { useLocation, useNavigate } from "react-router-dom";
import { Home, Settings as SettingsIcon, Shield, Users, CheckSquare, Menu } from "lucide-react";
import { useRole } from "../lib/useRole";
import { useAuth } from "../lib/auth"; // Import auth to check if user is logged in

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useRole();
  const user = useAuth((state: any) => state.user); // Check if user is logged in

  // 1. Hide on Splash/Login screens
  const hideOnRoutes = ["/", "/login", "/splash", "/consent"];
  if (hideOnRoutes.includes(location.pathname)) return null;

  // 2. Hide if user is not logged in
  if (!user) return null;

  // 3. Hide on specific full-screen views if needed (like MyCard maybe?)
  // if (location.pathname === "/my-card") return null;

  const tabs = [
    { label: "Home", path: "/dashboard", icon: Home },
    { label: "Settings", path: "/settings", icon: SettingsIcon },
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

