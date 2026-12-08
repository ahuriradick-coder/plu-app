import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Loader2, FileText, ChevronRight } from "lucide-react";

export default function StaffDash({ role, title, color }: { role: string; title: string; color: string }) {
  const [cases, setCases] = useState<any[]>([]); const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/dashboard/${role}`).then(r => setCases(r.data.cases || [])).catch(() => {}).finally(() => setLoading(false));
  }, [role]);

  return (
    <div className="space-y-4">
      <div className={`card p-5 border-none text-white bg-${color}-600`}><h1 className="text-xl font-bold">{title}</h1><p className="text-sm text-white/80 mt-1">{cases.length} pending cases</p></div>
      {loading ? <div className="text-center py-10"><Loader2 className="animate-spin w-8 h-8 mx-auto text-ink-400" /></div> : cases.length === 0 ? <div className="text-center py-10 text-ink-500 text-sm">No cases assigned.</div> : cases.map((c: any) => (
        <div key={c.id} className="card p-4 flex items-center justify-between"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-ink-100 flex items-center justify-center"><FileText className="w-5 h-5 text-ink-600" /></div><div><p className="font-bold text-ink-900 text-sm">{c.trackingCode}</p><p className="text-xs text-ink-500">{c.stage}</p></div></div><ChevronRight className="w-5 h-5 text-ink-400" /></div>
      ))}
    </div>
  );
}
