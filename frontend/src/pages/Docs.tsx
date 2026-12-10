import { PageLayout } from "../components/PageLayout";
import { FileText, ArrowRight } from "lucide-react";

export default function Docs() {
  const docs = [
    { id: 1, title: "Getting Started", desc: "How to register and verify your PLU account." },
    { id: 2, title: "Reporting Corruption", desc: "Step-by-step guide to submitting a secure report." },
    { id: 3, title: "Admin Guide", desc: "Managing members, events, and approvals." },
  ];

  return (
    <PageLayout
      title="Documentation"
      icon={<FileText className="w-5 h-5" />}
      color="#3B82F6"
      data={docs}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3B82F6] transition-all group cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#3B82F6]/10">
              <FileText className="w-6 h-6 text-[#3B82F6]" />
            </div>
            <ArrowRight className="w-5 h-5 text-[#71717A] group-hover:text-[#3B82F6] transition-colors" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
          <p className="text-[#A1A1AA] text-sm">{item.desc}</p>
        </div>
      )}
    />
  );
}
