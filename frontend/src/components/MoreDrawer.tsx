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
      { label: "My ID Card", path: "/my-card" },
      { label: "Notifications", path: "/notifications" },
      { label: "Rewards", path: "/rewards" },
      { label: "Referral", path: "/referral" },
      { label: "Verify", path: "/verify" },
      { label: "Training", path: "/training" },
      { label: "Passkey", path: "/passkey" },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Events", path: "/events" },
      { label: "Stories", path: "/stories" },
      { label: "Social", path: "/social" },
      { label: "Leaderboard", path: "/leaderboard" },
      { label: "Press Gallery", path: "/press" },
      { label: "Live Video", path: "/live-video" },
      { label: "Sewa Selfie", path: "/sewa-selfie" },
    ],
  },
  {
    title: "Civic Action",
    items: [
      { label: "Endorse", path: "/endorse" },
      { label: "Delegates", path: "/delegates" },
      { label: "Nominations", path: "/nominations" },
      { label: "Canvassing", path: "/canvassing" },
      { label: "Field Ops", path: "/field-ops" },
      { label: "Phone Bank", path: "/phone-bank" },
    ],
  },
  {
    title: "Elections",
    items: [
      { label: "Elections", path: "/elections" },
      { label: "E-Ballot", path: "/e-ballot" },
      { label: "Polls", path: "/polls" },
      { label: "Policy Voting", path: "/policy-voting" },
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
      { label: "Landing", path: "/landing" },
      { label: "Language", path: "/language" },
      { label: "Donations", path: "/donations" },
      { label: "Officers", path: "/officers" },
      { label: "Public Bios", path: "/bios" },
      { label: "Public Stats", path: "/stats" },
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
  {
    title: "Staff",
    adminOnly: true,
    items: [
      { label: "Staff Dashboard", path: "/staff/dash" },
      { label: "Review Queue", path: "/staff/review-queue" },
      { label: "Legal", path: "/staff/legal" },
      { label: "Investigation", path: "/staff/investigation" },
      { label: "Prosecution", path: "/staff/prosecution" },
      { label: "Court", path: "/staff/court" },
      { label: "Superadmin", path: "/staff/superadmin" },
    ],
  },
];

export default function MoreDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const { isAdmin } = useRole();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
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
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[61] w-full max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        style={{ fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <div className="flex items-center justify-between px-4 h-14 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <img src="/plu-logo-circle.png" alt="PLU" className="w-8 h-8 rounded-full object-cover" />
            <span className="text-[14px] font-black">All Pages</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5" style={{ maxHeight: "calc(100vh - 56px)" }}>
          {visible.map(section => (
            <div key={section.title}>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">{section.title}</h3>
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                {section.items.map((item, i) => (
                  <button
                    key={item.path + i}
                    onClick={() => go(item.path)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-left hover:bg-yellow-50 border-b border-gray-100 last:border-b-0"
                  >
                    <span className="text-[13px] font-medium text-black">{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  , document.body);
}

