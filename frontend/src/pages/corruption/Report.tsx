import { useState } from "react";
import { api } from "../../lib/api";
import { AlertTriangle, Loader2, CheckCircle } from "lucide-react";

export default function CorrReport() {
  const [form, setForm] = useState({ category: "STRAIGHTFORWARD", description: "", location: "", reporterName: "", reporterPhone: "", isAnonymous: false });
  const [busy, setBusy] = useState(false); const [ok, setOk] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      const res = await api.post("/corruption", form);
      setOk(res.data.trackingCode);
    } catch (ex: any) { alert(ex.response?.data?.error || "Failed."); }
    finally { setBusy(false); }
  }

  if (ok) return <div className="card p-8 text-center"><CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" /><h2 className="text-xl font-bold mb-2">Report Submitted</h2><p className="text-sm text-ink-500 mb-4">Your tracking code is:</p><div className="bg-ink-100 p-3 rounded-xl font-mono font-bold text-lg">{ok}</div><p className="text-xs text-ink-400 mt-4">Save this code to track your report.</p></div>;

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-plu-red text-white border-none"><h1 className="text-xl font-bold flex items-center gap-2"><AlertTriangle /> Report Corruption</h1><p className="text-sm text-red-100 mt-1">Confidential. All reports are protected.</p></div>
      <form onSubmit={submit} className="card p-5 space-y-4">
        <div><label className="label">Category</label><select className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}><option>STRAIGHTFORWARD</option><option>ANONYMOUS</option><option>PUBLIC</option></select></div>
        <div><label className="label">Description</label><textarea required className="input" rows={4} value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
        <div><label className="label">Location</label><input required className="input" value={form.location} onChange={e => setForm({...form, location: e.target.value})} /></div>
        <div><label className="label">Your Name</label><input className="input" value={form.reporterName} onChange={e => setForm({...form, reporterName: e.target.value})} /></div>
        <div><label className="label">Phone Number</label><input required className="input" value={form.reporterPhone} onChange={e => setForm({...form, reporterPhone: e.target.value})} /></div>
        <button type="submit" disabled={busy} className="btn-primary w-full bg-plu-red hover:bg-red-700 text-white">{busy ? <Loader2 className="animate-spin" /> : null} Submit Securely</button>
      </form>
    </div>
  );
}
