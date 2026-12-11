import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { X, ChevronRight } from "lucide-react";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const visible = SECTIONS.filter(s => !s.adminOnly || isAdmin);

  function go(path: string) {
    onClose();
    navigate(path);
  }

  return createPortal(
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 9998,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 300ms",
        }}
        aria-hidden="true"
      />
      <aside
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          maxWidth: "24rem",
          background: "#FFFFFF",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          zIndex: 9999,
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 300ms ease-out",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", height: 56, borderBottom: "1px solid #E5E5E5" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src="/plu-logo-circle.png" alt="PLU" style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontSize: 14, fontWeight: 900 }}>All Pages</span>
          </div>
          <button onClick={onClose} style={{ padding: 8, borderRadius: "50%", background: "transparent", border: "none", cursor: "pointer" }} aria-label="Close">
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {visible.map(section => (
            <div key={section.title} style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "#666", marginBottom: 8 }}>{section.title}</h3>
              <div style={{ border: "1px solid #E5E5E5", borderRadius: 12, overflow: "hidden" }}>
                {section.items.map((item, i) => (
                  <button
                    key={item.path + i}
                    onClick={() => go(item.path)}
                    style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", textAlign: "left", background: "transparent", border: "none", borderBottom: i === section.items.length - 1 ? "none" : "1px solid #F0F0F0", cursor: "pointer" }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{item.label}</span>
                    <ChevronRight style={{ width: 16, height: 16, color: "#999" }} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>,
    document.body
  );
}
