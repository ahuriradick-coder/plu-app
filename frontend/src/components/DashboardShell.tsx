import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Users, Wallet, Bell, User, Shield, BarChart3, CheckSquare } from "lucide-react";

const Y = "#FFD400";
const INK = "#111111";
const MUTE = "#666666";
const BORDER = "#E5E5E5";
const BG = "#F7F7F7";
const SURF = "#FFFFFF";

type NavItem = { label: string; icon: any; path: string };

const USER_NAV: NavItem[] = [
  { label: "Home",    icon: Home,   path: "/dashboard" },
  { label: "Wallet",  icon: Wallet, path: "/wallet" },
  { label: "Alerts",  icon: Bell,   path: "/alerts" },
  { label: "Profile", icon: User,   path: "/profile" },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Admin",     icon: Shield,      path: "/admin" },
  { label: "Members",   icon: Users,       path: "/admin/members" },
  { label: "Approvals", icon: CheckSquare, path: "/admin/approvals" },
  { label: "More",      icon: BarChart3,   path: "/admin/analytics" },
];

interface Props {
  children: ReactNode;
  variant?: "user" | "admin";
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  actions?: ReactNode;
}

export default function DashboardShell({
  children,
  variant = "user",
  title,
  subtitle,
  showBack = false,
  actions,
}: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const nav = variant === "admin" ? ADMIN_NAV : USER_NAV;

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: BG, fontFamily: "Inter, system-ui, sans-serif" }}>
      <header
        className="sticky top-0 z-30 w-full"
        style={{ background: SURF, borderBottom: `1px solid ${BORDER}` }}
      >
        <div className="max-w-md mx-auto flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2.5 min-w-0">
            {showBack ? (
              <button
                onClick={() => navigate(-1)}
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: BG }}
                aria-label="Back"
              >
                <span style={{ color: INK, fontSize: 20, lineHeight: 1 }}>â€¹</span>
              </button>
            ) : (
              <img
                src="/plu-logo-circle.png"
                alt="PLU"
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="text-[13px] font-black leading-tight truncate" style={{ color: INK }}>
                {title || (variant === "admin" ? "PLU Admin" : "PLU Mobi")}
              </p>
              {subtitle && (
                <p className="text-[10px] leading-tight truncate" style={{ color: MUTE }}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <button
              onClick={() => navigate("/profile")}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ background: variant === "admin" ? Y : BG }}
              aria-label="Profile"
            >
              <User className="w-4 h-4" style={{ color: INK }} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="max-w-md mx-auto px-4 pt-4 pb-24">{children}</div>
      </main>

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
    </div>
  );
}


