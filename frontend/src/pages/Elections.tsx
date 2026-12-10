import { PageLayout } from "../components/PageLayout";
import { Vote, CheckCircle2 } from "lucide-react";

export default function Elections() {
  const candidates = [
    { id: 1, name: "John Doe", role: "National Chairman", status: "Active" },
    { id: 2, name: "Jane Smith", role: "Secretary General", status: "Active" },
    { id: 3, name: "Mike Johnson", role: "Treasurer", status: "Pending" },
  ];

  return (
    <PageLayout
      title="Elections"
      icon={<Vote className="w-5 h-5" />}
      color="#3B82F6"
      data={candidates}
      onAddNew={() => alert("Open Add Candidate Modal")}
      onExport={() => alert("Exporting CSV...")}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3B82F6] transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] font-bold text-lg">
              {item.name.charAt(0)}
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Active' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'}`}>
              {item.status}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
          <p className="text-[#A1A1AA] text-sm">{item.role}</p>
          <button className="w-full mt-4 py-2 bg-[#1E1E1E] border border-[#27272A] rounded-xl text-sm font-bold text-white hover:border-[#3B82F6] transition-all group-hover:bg-[#3B82F6]/10">
            View Profile
          </button>
        </div>
      )}
    />
  );
}
