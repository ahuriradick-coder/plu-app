import { useState } from "react";
import { Search, Loader2, CheckCircle, XCircle } from "lucide-react";
import { api } from "../lib/api";

export default function Verify() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");

  async function search(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setResult(null); setErr("");
    try {
      const res = await api.get(`/verify/${query.toUpperCase().trim()}`);
      if (!res.data.found) setErr("No member found with that identifier.");
      else setResult(res.data);
    } catch { setErr("Error verifying. Try PC-100001 or PO-10001."); }
    finally { setBusy(false); }
  }

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-plu-yellow border-none">
        <h1 className="text-xl font-bold text-ink-900">Membership Verification</h1>
        <p className="text-sm text-ink-700 mt-1">Enter a PC Number (cadres) or PO Number (officers).</p>
      </div>
      <form onSubmit={search} className="flex gap-2">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="PC-100001 or PO-10001" className="input flex-1 font-mono uppercase" required />
        <button type="submit" disabled={busy} className="btn-primary px-6">{busy ? <Loader2 className="animate-spin w-5 h-5" /> : <Search className="w-5 h-5" />}</button>
      </form>
      {err && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200 flex items-center gap-2"><XCircle className="w-5 h-5" /> {err}</div>}
      {result && (
        <div className="card p-6 border-green-200 bg-green-50/50">
          <div className="flex items-center gap-2 text-green-700 font-bold mb-4"><CheckCircle className="w-6 h-6" /> VERIFIED {result.type}</div>
          <div className="space-y-2 text-sm">
            {result.member && (<><div className="flex justify-between border-b pb-2"><span className="text-ink-500">Name</span><span className="font-bold">{result.member.name}</span></div><div className="flex justify-between border-b pb-2"><span className="text-ink-500">PC Number</span><span className="font-mono font-bold">{result.member.pcNumber}</span></div><div className="flex justify-between"><span className="text-ink-500">Status</span><span className="font-bold text-green-600">{result.member.status}</span></div></>)}
            {result.officer && (<><div className="flex justify-between border-b pb-2"><span className="text-ink-500">Officer</span><span className="font-bold">{result.officer.name}</span></div><div className="flex justify-between"><span className="text-ink-500">PO Number</span><span className="font-mono font-bold">{result.officer.poNumber}</span></div></>)}
          </div>
        </div>
      )}
    </div>
  );
}
