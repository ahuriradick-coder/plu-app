import { PageLayout } from "../components/PageLayout";
import { ShieldAlert, Eye, CheckCircle2 } from "lucide-react";

export default function ReviewQueue() {
  const reports = [
    { id: 1, title: "Bribery at polling station", reporter: "Anonymous", date: "Today", severity: "High" },
    { id: 2, title: "Misuse of party funds", reporter: "John Doe", date: "Yesterday", severity: "Medium" },
    { id: 3, title: "Voter intimidation", reporter: "Jane Smith", date: "2 days ago", severity: "High" },
  ];

  return (
    <PageLayout
      title="Review Queue"
      icon={<ShieldAlert className="w-5 h-5" />}
      color="#EF4444"
      data={reports}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 border-l-4 border-l-[#EF4444] hover:bg-[#1E1E1E] transition-all">
          <div className="flex justify-between items-start mb-2">
            <span className={`px-2 py-1 rounded text-xs font-bold ${item.severity === 'High' ? 'bg-[#EF4444]/10 text-[#EF4444]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'}`}>
              {item.severity} Severity
            </span>
            <span className="text-xs text-[#71717A]">{item.date}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
          <p className="text-sm text-[#A1A1AA] mb-4">Reported by: {item.reporter}</p>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-[#1E1E1E] border border-[#27272A] rounded-xl text-sm font-bold text-white hover:border-[#EF4444] transition-all flex items-center justify-center gap-1">
              <Eye className="w-4 h-4" /> View
            </button>
            <button className="flex-1 py-2 bg-[#10B981]/10 text-[#10B981] rounded-xl text-sm font-bold hover:bg-[#10B981]/20 transition-all flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Resolve
            </button>
          </div>
        </div>
      )}
    />
  );
}
