import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { CheckCircle } from "lucide-react";

export default function CorrWall() {
  const [wall, setWall] = useState<any[]>([]);
  useEffect(() => { api.get("/corruption/wall").then(r => setWall(r.data || [])).catch(() => {}); }, []);
  return (
    <div className="space-y-4">
      <div className="card p-5 bg-ink-900 text-white border-none"><h1 className="text-xl font-bold">Wall of Justice</h1><p className="text-sm text-ink-300 mt-1">Public convictions.</p></div>
      {wall.length === 0 ? <div className="text-center py-10 text-ink-500 text-sm">No public convictions yet.</div> : wall.map((w: any) => (
        <div key={w.id} className="card p-4 border-l-4 border-l-green-500"><div className="flex items-center gap-2 text-green-600 text-xs font-bold uppercase mb-1"><CheckCircle className="w-4 h-4" /> Conviction</div><p className="font-bold text-ink-900">{w.trackingCode}</p></div>
      ))}
    </div>
  );
}
