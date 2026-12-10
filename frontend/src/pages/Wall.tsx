import { PageLayout } from "../components/PageLayout";
import { Shield, AlertTriangle } from "lucide-react";

export default function Wall() {
  const wallItems = [
    { id: 1, title: "Corruption Case Resolved", location: "Kampala", date: "Dec 8, 2026", summary: "Funds recovered and returned to the community." },
    { id: 2, title: "Officer Suspended", location: "Mbarara", date: "Dec 5, 2026", summary: "Investigation into misuse of office completed." },
    { id: 3, title: "Bribery Charges Filed", location: "Gulu", date: "Dec 1, 2026", summary: "Suspects charged in court following PLU report." },
  ];

  return (
    <PageLayout
      title="Wall of Resolved Cases"
      icon={<Shield className="w-5 h-5" />}
      color="#10B981"
      data={wallItems}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 border-l-4 border-l-[#10B981] hover:bg-[#1E1E1E] transition-all">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-[#10B981]" />
            <span className="text-xs font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded">{item.date}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
          <p className="text-sm text-[#A1A1AA] mb-2">{item.summary}</p>
          <p className="text-xs text-[#71717A]">{item.location}</p>
        </div>
      )}
    />
  );
}
