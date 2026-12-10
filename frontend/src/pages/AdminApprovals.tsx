import { PageLayout } from "../components/PageLayout";
import { CheckCircle2, XCircle, UserCheck } from "lucide-react";

export default function AdminApprovals() {
  const requests = [
    { id: 1, name: "David Okello", role: "New Member", date: "Today", status: "Pending" },
    { id: 2, name: "Sarah Namutebi", role: "Officer Request", date: "Yesterday", status: "Pending" },
    { id: 3, name: "Peter Wanyama", role: "New Member", date: "2 days ago", status: "Pending" },
  ];

  return (
    <PageLayout
      title="Member Approvals"
      icon={<UserCheck className="w-5 h-5" />}
      color="#10B981"
      data={requests}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#10B981] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-full bg-[#10B981]/10 flex items-center justify-center text-[#10B981] font-bold text-lg">
              {item.name.charAt(0)}
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F59E0B]/10 text-[#F59E0B]">{item.status}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
          <p className="text-[#A1A1AA] text-sm mb-1">{item.role}</p>
          <p className="text-xs text-[#71717A] mb-4">{item.date}</p>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-[#10B981] text-white rounded-xl text-sm font-bold hover:bg-[#059669] transition-colors flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Approve
            </button>
            <button className="flex-1 py-2 bg-[#EF4444]/10 text-[#EF4444] rounded-xl text-sm font-bold hover:bg-[#EF4444]/20 transition-colors flex items-center justify-center gap-1">
              <XCircle className="w-4 h-4" /> Reject
            </button>
          </div>
        </div>
      )}
    />
  );
}
