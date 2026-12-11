import { PageHeader } from "../components/ui/PageHeader";
import { ShieldAlert, MapPin, Clock } from "lucide-react";

export default function Wall() {
  const reports = [
    { id: "PLU-CORR-1102", title: "Bribery at Checkpoint", location: "Kampala", time: "2 hours ago", status: "Verified" },
    { id: "PLU-CORR-1101", title: "Misuse of District Funds", location: "Gulu", time: "5 hours ago", status: "Investigating" },
    { id: "PLU-CORR-1099", title: "Ghost Workers on Payroll", location: "Mbarara", time: "1 day ago", status: "Action Taken" },
    { id: "PLU-CORR-1095", title: "Illegal Land Eviction", location: "Wakiso", time: "2 days ago", status: "Verified" }
  ];

  return (
    <PageHeader title="Corruption Wall" description="Public ledger of reported cases">
      <div className="p-4 max-w-md mx-auto pb-28">
        <div className="flex items-center gap-2 bg-surface p-4 rounded-xl border border-border mb-6">
          <ShieldAlert size={20} className="text-red-500" />
          <p className="text-xs text-muted">All reports are anonymised. Names of whistleblowers are strictly protected.</p>
        </div>

        <div className="flex flex-col gap-4">
          {reports.map((r, i) => (
            <div key={i} className="bg-surface p-4 rounded-xl border border-border shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono font-bold text-muted">{r.id}</span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${r.status === 'Verified' ? 'bg-green-100 text-green-700' : r.status === 'Investigating' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{r.status}</span>
              </div>
              <h3 className="font-bold text-sm text-text mb-3">{r.title}</h3>
              <div className="flex items-center gap-4 text-xs text-muted">
                <div className="flex items-center gap-1"><MapPin size={12} /> {r.location}</div>
                <div className="flex items-center gap-1"><Clock size={12} /> {r.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageHeader>
  );
}
