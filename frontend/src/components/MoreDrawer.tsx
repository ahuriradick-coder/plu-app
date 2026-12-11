import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { ChevronRight } from "lucide-react";
import { useRole } from "../lib/useRole";

type Item = { label: string; path: string };
type Section = { title: string; items: Item[]; adminOnly?: boolean };

const SECTIONS: Section[] = [
  { title: "My PLU", items: [
    { label: "Dashboard", path: "/dashboard" },
    { label: "My ID Card", path: "/my-card" },
    { label: "Notifications", path: "/notifications" },
    { label: "Rewards", path: "/rewards" },
    { label: "Referral", path: "/referral" },
    { label: "Verify", path: "/verify" },
    { label: "Training", path: "/training" },
    { label: "Passkey", path: "/passkey" },
  ]},
  { title: "Community", items: [
    { label: "Events", path: "/events" },
    { label: "Stories", path: "/stories" },
    { label: "Social", path: "/social" },
    { label: "Leaderboard", path: "/leaderboard" },
    { label: "Press Gallery", path: "/press" },
    { label: "Live Video", path: "/live-video" },
    { label: "Sewa Selfie", path: "/sewa-selfie" },
  ]},
  { title: "Civic Action", items: [
    { label: "Endorse", path: "/endorse" },
    { label: "Delegates", path: "/delegates" },
    { label: "Nominations", path: "/nominations" },
    { label: "Canvassing", path: "/canvassing" },
    { label: "Field Ops", path: "/field-ops" },
    { label: "Phone Bank", path: "/phone-bank" },
  ]},
  { title: "Elections", items: [
    { label: "Elections", path: "/elections" },
    { label: "E-Ballot", path: "/e-ballot" },
    { label: "Polls", path: "/polls" },
    { label: "Policy Voting", path: "/policy-voting" },
  ]},
  { title: "Corruption", items: [
    { label: "Report Corruption", path: "/corruption/report" },
    { label: "Track Report", path: "/corruption/track" },
    { label: "Corruption Wall", path: "/corruption/wall" },
  ]},
  { title: "Info", items: [
    { label: "Manifesto", path: "/manifesto" },
    { label: "FAQ", path: "/faq" },
    { label: "Docs", path: "/docs" },
    { label: "Landing", path: "/landing" },
    { label: "Language", path: "/language" },
    { label: "Donations", path: "/donations" },
    { label: "Officers", path: "/officers" },
    { label: "Public Bios", path: "/bios" },
    { label: "Public Stats", path: "/stats" },
  ]},
  { title: "Admin", adminOnly: true, items: [
    { label: "Admin Home", path: "/admin" },
    { label: "Approvals", path: "/admin/approvals" },
    { label: "Analytics", path: "/admin/analytics" },
    { label: "Alerts", path: "/admin/alerts" },
    { label: "Officers", path: "/admin/officers" },
    { label: "Events", path: "/admin/events" },
    { label: "Photos", path: "/admin/photos" },
    { label: "Points Award", path: "/admin/points" },
    { label: "Bulk Import", path: "/admin/bulk-import" },
    { label: "Content Studio", path: "/admin/content-studio" },
    { label: "Retention", path: "/admin/retention" },
  ]},
  { title: "Staff", adminOnly: true, items: [
    { label: "Staff Dashboard", path: "/staff/dash" },
    { label: "Review Queue", path: "/staff/review-queue" },
    { label: "Legal", path: "/staff/legal" },
    { label: "Investigation", path: "/staff/investigation" },
    { label: "Prosecution", path: "/staff/prosecution" },
    { label: "Court", path: "/staff/court" },
    { label: "Superadmin", path: "/staff/superadmin" },
  ]},
];

export default function MoreDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { isAdmin } = useRole();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open, onClose]);

  if (!open) return null;

  const visible = SECTIONS.filter(s => !s.adminOnly || isAdmin);

  function go(path: string) {
    onClose();
    navigate(path);
  }

  return createPortal(
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9998, background: "rgba(0,0,0,0.4)" }} />
      <div
      ref={ref}
      style={{
        position: "fixed", top: 64, right: 16, width: "calc(100% - 32px)", maxWidth: 380,
                maxHeight: "calc(100vh - 80px)",
        background: "#FFFFFF",
        border: "1px solid #E5E5E5",
        borderRadius: 16,
        boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #E5E5E5", display: "flex", alignItems: "center", gap: 8 }}>
        <img src="/plu-lion-logo.png" alt="PLU" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
        <span style={{ fontSize: 14, fontWeight: 900 }}>All Pages</span>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
        {visible.map((section, idx) => (
          <details key={section.title} open={idx < 2} style={{ marginBottom: 4 }}>
            <summary
              style={{
                cursor: "pointer",
                padding: "8px 8px",
                fontSize: 11,
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#666",
                listStyle: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderRadius: 8,
              }}
            >
              <span>{section.title}</span>
              <ChevronRight style={{ width: 14, height: 14, color: "#999" }} />
            </summary>
            <div style={{ paddingLeft: 0 }}>
              {section.items.map((item, i) => (
                <button
                  key={item.path + i}
                  onClick={() => go(item.path)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "9px 12px",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#111",
                    background: "transparent",
                    border: "none",
                    borderRadius: 8,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#FFF8D6")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <span>{item.label}</span>
                  <ChevronRight style={{ width: 14, height: 14, color: "#999" }} />
                </button>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
    </>,
    document.body
  );
}





