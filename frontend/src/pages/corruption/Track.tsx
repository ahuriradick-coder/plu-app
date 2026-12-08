import { useState } from "react";
import { api } from "../../lib/api";
import { Search } from "lucide-react";

export default function CorrTrack() {
  const [code, setCode] = useState(""); const [data, setData] = useState<any>(null); const [err, setErr] = useState("");

  async function track(e: React.FormEvent) {
    e.preventDefault(); setData(null); setErr("");
    try { const r = await api.get(`/corruption/track/${code}`); setData(r.data); } catch { setErr("Report not found."); }
  }

  return (
    <div className="space-y-4">
      <div className="card p-5"><h1 className="text-xl font-bold">Track Report</h1></div>
      <form onSubmit={track} className="flex gap-2"><input value={code} onChange={e => setCode(e.target.value)} placeholder="PLU-COR-XXXX" className="input font-mono uppercase flex-1" required /><button className="btn-primary"><Search /></button></form>
      {err && <p className="text-red-500 text-sm">{err}</p>}
      {data && <div className="card p-5"><p className="text-xs text-ink-500 uppercase font-bold mb-1">Status</p><p className="text-lg font-bold text-ink-900">{data.stage}</p><p className="text-xs text-ink-500 mt-4 uppercase font-bold mb-1">Category</p><p className="font-medium">{data.category}</p></div>}
    </div>
  );
}
