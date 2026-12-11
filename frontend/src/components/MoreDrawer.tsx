import { useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { X, ChevronRight } from "lucide-react";
import { useRole } from "../lib/useRole";

type Item = { label: string; path: string };
type Section = { title: string; items: Item[]; adminOnly?: boolean };

const SECTIONS: Section[] = [
  {
    title: "My PLU",
    items: [
      { label: "Dashboard", path: "/dashboard" },
      { label: "Notifications", path: "/notifications" },
      { label: "Verify", path: "/verify" },
      { label: "Settings", path: "/settings" },
    ],
  },
  {
    title: "Corruption",
    items: [
      { label: "Report Corruption", path: "/corruption/report" },
      { label: "Track Report", path: "/corruption/track" },
      { label: "Corruption Wall", path: "/corruption/wall" },
    ],
  },
  {
    title: "Info",
    items: [
      { label: "Manifesto", path: "/manifesto" },
      { label: "FAQ", path: "/faq" },
      { label: "Docs", path: "/docs" },
      { label: "Officers", path: "/officers" },
    ],
  },
  {
    title: "Admin",
    adminOnly: true,
    items: [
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
    ],
  },
];

export default function MoreDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { isAdmin } = useRole();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  const visible = SECTIONS.filter(s => !s.adminOnly || isAdmin);

  const drawerContent = (
    <>
      <div 
        onClick={onClose} 
        style={{ 
          position: "fixed", 
          inset: 0, 
          zIndex: 9998, 
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(2px)"
        }} 
      />

      <div
        style={{
          position: "fixed",
          top: 64,
          right: 16,
          width: "calc(100% - 32px)",
          maxWidth: 380,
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
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #E5E5E5", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src="/plu-lion-logo.png" alt="PLU" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ fontSize: 14, fontWeight: 900 }}>All Pages</span>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: 4 }}>
            <X size={20} color="#666" />
          </button>
        </div>
        
        <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
          {visible.map((section, idx) => (
            <details key={section.title} open={idx < 2} style={{ marginBottom: 4 }}>
              <summary
                style={{
                  cursor: "pointer",
                  padding: "8px 12px",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#999",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  outline: "none",
                }}
              >
                {section.title}
              </summary>
              <div style={{ display: "flex", flexDirection: "column", gap: 2, padding: "0 4px 8px 4px" }}>
                {section.items.map(item => (
                  <button
                    key={item.path}
                    onClick={() => go(item.path)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      background: "none",
                      border: "none",
                      borderRadius: 8,
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: 14,
                      color: "#333",
                      width: "100%",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#F5F5F5")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                  >
                    {item.label}
                    <ChevronRight size={14} color="#999" />
                  </button>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
}

