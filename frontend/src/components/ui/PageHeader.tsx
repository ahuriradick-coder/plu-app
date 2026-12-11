import type { ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { User, ChevronLeft } from "lucide-react";
import BottomNav from "../BottomNav";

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
            {actions}
            <button
              onClick={() => navigate("/profile")}
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ background: v === "admin" ? Y : BG }}
              aria-label="Profile"
            >
              <User className="w-4 h-4" style={{ color: INK }} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="max-w-md mx-auto px-4 pt-4 pb-24">
          {children}
        </div>
      </main>

      <BottomNav variant={v} />
    </div>
  );
}
