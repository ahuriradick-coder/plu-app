import { useState } from "react";
import { useAuth } from "../lib/auth";
import { Loader2, CheckCircle } from "lucide-react";
import { api } from "../lib/api";

export default function Endorse() {
  const { member } = useAuth() as any;
  const [form, setForm] = useState({ firstName: member?.name?.split(" ")[0] || "", lastName: member?.name?.split(" ").slice(1).join(" ") || "", gender: "", nin: "", ageGroup: "", district: "", message: "" });
  const [busy, setBusy] = useState(false); const [ok, setOk] = useState(false); const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      await api.post("/endorsements", { ...form, consentGiven: true, source: "WEB" });
      setOk(true);
    } catch (ex: any) { setErr(ex.response?.data?.error || "Failed to submit."); }
    finally { setBusy(false); }
  }

  if (ok) return <div className="card p-8 text-center"><CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" /><h2 className="text-xl font-bold mb-2">Endorsement Recorded</h2><p className="text-ink-500">Thank you for your support.</p></div>;

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-ink-900 text-white">
        <h1 className="text-xl font-bold">Presidential Endorsement</h1>
        <p className="text-sm text-ink-300 mt-1">Add your name to the campaign.</p>
      </div>
      {err && <div className="p-3 bg-red-50 text-red-700 rounded-xl text-sm">{err}</div>}
      <form onSubmit={submit} className="card p-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">First Name</label><input required className="input" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} /></div>
          <div><label className="label">Surname</label><input required className="input" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} /></div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Gender</label><select className="input" value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}><option value="">Select</option><option value="female">Female</option><option value="male">Male</option></select></div>
          <div><label className="label">Age Group</label><select className="input" value={form.ageGroup} onChange={e => setForm({...form, ageGroup: e.target.value})} required><option value="">Select</option>{["18-25","26-35","36-45","46-55","56-65","66-plus"].map(a => <option key={a} value={a}>{a}</option>)}</select></div>
        </div>
        <div><label className="label">National ID (NIN)</label><input required className="input font-mono uppercase" maxLength={14} placeholder="CM12345678ABCD" value={form.nin} onChange={e => setForm({...form, nin: e.target.value.toUpperCase()})} /></div>
        <div><label className="label">District</label><input required className="input" placeholder="Kampala" value={form.district} onChange={e => setForm({...form, district: e.target.value})} /></div>
        <div><label className="label">Message (optional)</label><textarea className="input" rows={2} maxLength={500} value={form.message} onChange={e => setForm({...form, message: e.target.value})} /></div>
        <button type="submit" disabled={busy} className="btn-primary w-full">{busy ? <Loader2 className="animate-spin" /> : null} Record Endorsement</button>
      </form>
    </div>
  );
}
