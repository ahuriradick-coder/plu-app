import { PageLayout } from "../components/PageLayout";
import { PenTool, Edit3 } from "lucide-react";

export default function ContentStudio() {
  const drafts = [
    { id: 1, title: "Draft: National Rally Speech", type: "Speech", date: "Dec 10, 2026" },
    { id: 2, title: "Draft: Campaign Flyer Design", type: "Design", date: "Dec 8, 2026" },
    { id: 3, title: "Draft: Press Release - Healthcare", type: "Press", date: "Dec 5, 2026" },
  ];

  return (
    <PageLayout
      title="Content Studio"
      icon={<PenTool className="w-5 h-5" />}
      color="#8B5CF6"
      data={drafts}
      onAddNew={() => alert("Create New Draft")}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#8B5CF6] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#8B5CF6]/10">
              <Edit3 className="w-6 h-6 text-[#8B5CF6]" />
            </div>
            <span className="text-xs font-bold text-[#A1A1AA] bg-[#1E1E1E] px-2 py-1 rounded">{item.type}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
          <p className="text-sm text-[#71717A]">{item.date}</p>
        </div>
      )}
    />
  );
}
