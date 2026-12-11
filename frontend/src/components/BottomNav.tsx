import { useLocation, useNavigate } from "react-router-dom";
import { Home, Settings as SettingsIcon, Shield, Users, AlertTriangle, Moon } from "lucide-react";
import { useRole } from "../lib/useRole";
import { useAuth } from "../lib/auth";
import { useEffect, useState } from "react";

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin } = useRole();
  
  const auth = useAuth();
  const user = auth?.user || (auth as any)?.state?.user;

  // Dark mode state
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check local storage on load
    if (localStorage.getItem("theme") === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  if (location.pathname === "/" || location.pathname === "/login" || location.pathname === "/splash") {
    return null;
  }
  
  if (!user) {
    return null;
  }

  const tabs = [
    { label: "Home", path: "/dashboard", icon: Home },
    { label: "Admin", path: "/admin", icon: Shield, adminOnly: true },
    { label: "Members", path: "/members", icon: Users, adminOnly: false },
    { label: "Report", path: "/corruption/report", icon: AlertTriangle, isRed: true },
    { label: "Settings", path: "/settings", icon: SettingsIcon },
    { label: "Theme", path: "#", icon: Moon, isAction: true, onClick: toggleDarkMode }
  ];

  const visibleTabs = tabs.filter(tab => {
    if (tab.adminOnly === true) return isAdmin;
    if (tab.adminOnly === false) return !isAdmin;
    return true;
  });

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-[99999] bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-200/50 dark:border-gray-800 flex justify-around items-center transition-colors duration-300"
      style={{ 
        height: "64px", 
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.03)"
      }}
    >
      {visibleTabs.map((tab) => {
        const isActive = !tab.isAction && (
          location.pathname === tab.path || 
          (tab.path !== '/dashboard' && location.pathname.startsWith(tab.path))
        );
        const Icon = tab.icon;

        return (
          <button
            key={tab.label}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 ${
              tab.isRed && !isActive ? "text-red-500 hover:text-red-600" : 
              isActive ? "text-black dark:text-white" : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            }`}
            onClick={() => {
              if (tab.isAction && tab.onClick) {
                tab.onClick();
              } else {
                navigate(tab.path);
              }
            }}
          >
            <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${
              isActive && !tab.isRed ? "bg-[#FFD400]/20 scale-105" : 
              isActive && tab.isRed ? "bg-red-50 dark:bg-red-900/20 scale-105" : 
              "scale-100"
            }`}>
              <Icon className={`w-5 h-5 ${
                tab.isRed && !isActive ? "stroke-[2.5px]" : 
                isActive ? "stroke-[2.5px]" : "stroke-[2px]"
              }`} />
              {isActive && (
                <span className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                  tab.isRed ? "bg-red-500" : "bg-[#FFD400]"
                } shadow-sm`} />
              )}
            </div>
            <span className={`text-[10px] tracking-wide ${
              tab.isRed && !isActive ? "font-bold text-red-500" :
              isActive ? "font-bold text-black dark:text-white" : "font-medium"
            }`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
