import { useState } from "react";
import { api } from "../lib/api";
export default function AdminPointsAward() {
  const [pc, setPc] = useState("");
  const [points, setPoints] = useState(10);
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const submit = async (e: any) => {
    e.preventDefault();
    try { await api.post("/admin/points/award", { pcNo: pc, points, reason }); setMsg("Awarded!"); }
    catch (err: any) { setMsg(err?.response?.data?.error || "Failed"); }
  };
  return (
    <div className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Award Points</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="border p-2 w-full rounded" placeholder="Member PC No" value={pc} onChange={e => setPc(e.target.value)} />
        <input type="number" className="border p-2 w-full rounded" value={points} onChange={e => setPoints(+e.target.value)} />
        <input className="border p-2 w-full rounded" placeholder="Reason" value={reason} onChange={e => setReason(e.target.value)} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Award</button>
        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </div>
  );
}