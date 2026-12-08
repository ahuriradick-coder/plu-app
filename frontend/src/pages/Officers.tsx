import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Search, MapPin, User } from "lucide-react";

export default function Officers() {
  const [data, setData] = useState<any>({ officers: [], meta: { total: 0 } });
  const [q, setQ] = useState("");

  useEffect(() => {
    api.get(`/officers?q=${q}`).then(r => setData(r.data)).catch(() => {});
  }, [q]);

  return (
    <div className="space-y-4">
      <div className="card p-5"><h1 className="text-xl font-bold">Officers Register</h1><p className="text-sm text-ink-500 mt-1">Public register of {data.meta.total} Patriotic Officers.</p></div>
      <div className="relative"><Search className="absolute left-4 top-3.5 w-5 h-5 text-ink-400" /><input placeholder="Search by name or PO..." className="input pl-12" value={q} onChange={e => setQ(e.target.value)} /></div>
      <div className="space-y-3">
        {data.officers.map((o: any) => (
          <div key={o.id} className="card p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-plu-yellow rounded-full flex items-center justify-center flex-shrink-0"><User className="w-6 h-6 text-ink-900" /></div>
            <div className="flex-1"><p className="font-bold text-ink-900">{o.name}</p><p className="text-xs text-ink-500 font-mono">{o.poNumber} · {o.role}</p><p className="text-xs text-ink-400 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> {o.location}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
