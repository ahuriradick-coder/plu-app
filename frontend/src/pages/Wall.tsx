import { PageHeader } from "../components/ui/PageHeader";
import { ShieldAlert, MapPin, Clock, Filter, ThumbsUp } from "lucide-react";

export default function Wall() {
  const reports = [
    { id: "PLU-CORR-1102", title: "Bribery at Checkpoint", location: "Kampala", time: "2 hours ago", status: "Verified", supports: 142 },
    { id: "PLU-CORR-1101", title: "Misuse of District Funds", location: "Gulu", time: "5 hours ago", status: "Investigating", supports: 89 },
    { id: "PLU-CORR-1099", title: "Ghost Workers on Payroll", location: "Mbarara", time: "1 day ago", status: "Action Taken", supports: 320 },
    { id: "PLU-CORR-1095", title: "Illegal Land Eviction", location: "Wakiso", time: "2 days ago", status: "Verified", supports: 215 }
  ];

  return (
    <PageHeader title="Corruption Wall" description="Public ledger of reported cases">
      <div className="p-4 max-w-md mx-auto pb-32">
        
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-2 scrollbar-hide">
          <button className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-full whitespace-nowrap flex items-center gap-1"><Filter size={12}/> All Reports</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-full whitespace-nowrap">Verified</button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-full whitespace-nowrap">Investigating</button>
        </div>

        <div className="flex items-center gap-2 bg-red-50 p-4 rounded-xl border border-red-100 mb-6">
          <ShieldAlert size={20} className="text-red-500 shrink-0" />
          <p className="text-xs text-red-900 font-medium">All reports are anonymised. Names of whistleblowers are strictly protected by law.</p>
        </div>

        <div className="flex flex-col gap-4">
          {reports.map((r, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-mono font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">{r.id}</span>
                <span className={`px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider ${r.status === 'Verified' ? 'bg-green-100 text-green-700 border border-green-200' : r.status === 'Investigating' ? 'bg-orange-100 text-orange-700 border border-orange-200' : 'bg-blue-100 text-blue-700 border border-blue-200'}`}>{r.status}</span>
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-3">{r.title}</h3>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1"><MapPin size={14} /> {r.location}</div>
                  <div className="flex items-center gap-1"><Clock size={14} /> {r.time}</div>
                </div>
                <button className="flex items-center gap-1 text-gray-900 font-bold hover:text-red-600 transition-colors">
                  <ThumbsUp size={14} /> {r.supports}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageHeader>
  );
}
