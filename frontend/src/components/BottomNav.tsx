import { useNavigate, useLocation } from "react-router-dom";
import { Home, Wallet, Bell, User, Shield, Users, CheckSquare, BarChart3 } from "lucide-react";

const Y = "#FFD400";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const SURF = "#FFFFFF";

type NavItem = { label: string; icon: any; path: string };

const USER_NAV: NavItem[] = [
  { label: "Home",    icon: Home,   path: "/dashboard" },
  { label: "Wallet",  icon: Wallet, path: "/my-card" },
  { label: "Alerts",  icon: Bell,   path: "/notifications" },
  { label: "More",    icon: User,   path: "/more" },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Admin",     icon: Shield,      path: "/admin" },
  { label: "Members",   icon: Users,       path: "/admin" },
  { label: "Approvals", icon: CheckSquare, path: "/admin/approvals" },
  { label: "More",      icon: BarChart3,   path: "/more" },
];

export default function BottomNav({ variant = "user" }: { variant?: "user" | "admin" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const nav = variant === "admin" ? ADMIN_NAV : USER_NAV;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40"
      style={{ background: SURF, borderTop: `1px solid ${BORDER}` }}
    >
      <div className="max-w-md mx-auto grid grid-cols-4">
        {nav.map(item => {
          const active = location.pathname === item.path || location.pathname.startsWith(item.path + "/");
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-0.5 py-2.5"
              style={{ color: active ? INK : MUTE }}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold">{item.label}</span>
              {active && <span className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ background: Y }} />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

