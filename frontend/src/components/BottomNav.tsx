import { NavLink, useLocation } from "react-router-dom";
import { Home, Wallet, Bell, Menu, Shield, Users, CheckSquare } from "lucide-react";
import { useRole } from "../lib/useRole";

export default function BottomNav() {
  const location = useLocation();
  const { isAdmin } = useRole();

  // Determine which tabs to show. Admins get a different middle tab.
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
      className="fixed bottom-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md border-t border-border flex items-center justify-around pb-safe"
      style={{ 
        height: "64px", 
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.05)"
      }}
    >
      {tabs.map((tab) => {
        const isActive = !tab.isDrawer && location.pathname.startsWith(tab.path);
        const Icon = tab.icon;

        return (
          <button
            key={tab.label}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 ${
              isActive ? "text-accent scale-105" : "text-muted hover:text-text"
            }`}
            onClick={() => {
              if (tab.isDrawer) {
                // Dispatch a custom event to open the drawer from PageHeader
                window.dispatchEvent(new Event("open-more-drawer"));
              } else {
                // Standard navigation handled by NavLink if we used it, but we are using button for the drawer
                window.location.href = tab.path;
              }
            }}
          >
            <div className={`relative p-1.5 rounded-xl transition-colors ${isActive ? "bg-accent/10" : ""}`}>
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-[1.5px]"}`} />
              {isActive && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent animate-pulse" />
              )}
            </div>
            <span className={`text-[10px] font-bold ${isActive ? "text-accent" : ""}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
