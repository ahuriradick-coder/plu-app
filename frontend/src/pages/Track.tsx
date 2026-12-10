import { PageLayout } from "../components/PageLayout";
import { Activity, CheckCircle2, Clock } from "lucide-react";

export default function Track() {
  const reports = [
    { id: 1, title: "Bribery at Polling Station", status: "Resolved", date: "Dec 5, 2026" },
    { id: 2, title: "Misuse of Public Funds", status: "Under Investigation", date: "Dec 8, 2026" },
    { id: 3, title: "Voter Intimidation", status: "Submitted", date: "Dec 10, 2026" },
  ];

  return (
    <PageLayout
      title="Track Reports"
      icon={<Activity className="w-5 h-5" />}
      color="#3B82F6"
      data={reports}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3B82F6] transition-all">
          <div className="flex items-center gap-3 mb-4">
            {item.status === 'Resolved' ? (
              <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
            ) : item.status === 'Under Investigation' ? (
              <Clock className="w-6 h-6 text-[#F59E0B]" />
            ) : (
              <Activity className="w-6 h-6 text-[#3B82F6]" />
            )}
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              item.status === 'Resolved' ? 'bg-[#10B981]/10 text-[#10B981]' : 
              item.status === 'Under Investigation' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' : 
              'bg-[#3B82F6]/10 text-[#3B82F6]'
            }`}>{item.status}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
          <p className="text-sm text-[#71717A]">Submitted: {item.date}</p>
        </div>
      )}
    />
  );
}
