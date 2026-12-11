import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { ChevronRight } from "lucide-react";

type Item = { label: string; path: string; desc?: string };
type Section = { title: string; items: Item[] };

const SECTIONS: Section[] = [
  {
    title: "My PLU",
    items: [
      { label: "Dashboard",   path: "/dashboard" },
      { label: "My ID Card",   path: "/my-card" },
      { label: "Notifications", path: "/notifications" },
      { label: "Rewards",       path: "/rewards" },
      { label: "Referral",     path: "/referral" },
      { label: "Verify",        path: "/verify" },
      { label: "Training",      path: "/training" },
      { label: "Passkey",       path: "/passkey" },
    ],
  },
  {
    title: "Community",
    items: [
      { label: "Events",          path: "/events" },
      { label: "Stories",         path: "/stories" },
      { label: "Social",          path: "/social" },
      { label: "Leaderboard",      path: "/leaderboard" },
      { label: "Press Gallery",   path: "/press" },
      { label: "Live Video",      path: "/live-video" },
      { label: "Sewa Selfie",     path: "/sewa-selfie" },
    ],
  },
  {
    title: "Civic Action",
    items: [
      { label: "Endorse",        path: "/endorse" },
      { label: "Delegates",       path: "/delegates" },
      { label: "Nominations",    path: "/nominations" },
      { label: "Canvassing",     path: "/canvassing" },
      { label: "Field Ops",      path: "/field-ops" },
      { label: "Phone Bank",    path: "/phone-bank" },
    ],
  },
  {
    title: "Elections",
    items: [
      { label: "Elections",      path: "/elections" },
      { label: "E-Ballot",      path: "/e-ballot" },
      { label: "Polls",          path: "/polls" },
      { label: "Policy Voting", path: "/policy-voting" },
    ],
  },
  {
    title: "Corruption",
    items: [
      { label: "Report Corruption", path: "/corruption/report" },
      { label: "Track Report",     path: "/corruption/track" },
      { label: "Corruption Wall", path: "/corruption/wall" },
    ],
  },
  {
    title: "Info",
    items: [
      { label: "Manifesto",     path: "/manifesto" },
      { label: "Faq",          path: "/faq" },
      { label: "Docs",         path: "/docs" },
      { label: "Landing",      path: "/landing" },
      { label: "Language",      path: "/language" },
      { label: "Donations",      path: "/donations" },
      { label: "Officers",       path: "/officers" },
      { label: "Public Bios",    path: "/bios" },
      { label: "Public Stats",   path: "/stats" },
    ],
  },
  {
    title: "Admin",
    items: [
      { label: "Admin Home",        path: "/admin" },
      { label: "Members",          path: "/admin" },
      { label: "Approvals",        path: "/admin/approvals" },
      { label: "Analytics",         path: "/admin/analytics" },
      { label: "Alerts",            path: "/admin/alerts" },
      { label: "Officers",          path: "/admin/officers" },
      { label: "Events",            path: "/admin/events" },
      { label: "Photos",           path: "/admin/photos" },
      { label: "Points Award",      path: "/admin/points" },
      { label: "Bulk Import",       path: "/admin/bulk-import" },
      { label: "Content Studio",    path: "/admin/content-studio" },
      { label: "Retention",         path: "/admin/retention" },
    ],
  },
  {
    title: "Staff",
    items: [
      { label: "Staff Dashboard", path: "/staff/dash" },
      { label: "Review Queue",    path: "/staff/review-queue" },
      { label: "Legal",           path: "/staff/legal" },
      { label: "Investigation",   path: "/staff/investigation" },
      { label: "Prosecution",     path: "/staff/prosecution" },
      { label: "Court",            path: "/staff/court" },
      { label: "Superadmin",      path: "/staff/superadmin" },
    ],
  },
];

export default function More() {
  const navigate = useNavigate();

  return (
    <PageHeader title="All Pages" description="Every feature in the app">
      <div className="space-6">
        {SECTIONS.map(section => (
          <div key={section.title}>
            <h3 className="text-[11px] font-black uppercase tracking-widest text-gray-500 mb-2 px-1">
              {section.title}
            </h3>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
              {section.items.map((item, i) => (
                <button
                  key={item.path + i}
                  onClick={() => navigate(item.path)}
                  className="flex items-center justify-between w-full px-4 py-3.5 text-left hover:bg-yellow-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <span className="text-[14px] font-medium text-black">{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageHeader>
  );
}
