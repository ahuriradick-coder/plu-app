import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function AdminPhotos() {
  const [pending, setPending] = useState<any[]>([]);
  const load = async () => {
    try { const { data } = await api.get("/photos"); setPending(data.pending || []); } catch (e) { console.error(e); }
  };
  useEffect(() => { load(); }, []);
  const act = async (id: string, action: string) => { await api.post(`/photos/${id}/${action}`); load(); };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Photo Approval Queue ({pending.length})</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pending.map((m: any) => (
          <div key={m.id} className="border rounded p-2">
            <img src={m.photoUrl} alt={m.fullName} className="w-full h-40 object-cover rounded" />
            <p className="mt-2 font-semibold text-sm">{m.fullName}</p>
            <p className="text-xs text-gray-500">{m.pcNo}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => act(m.id, "approve")} className="flex-1 bg-green-600 text-white px-2 py-1 rounded text-xs">Approve</button>
              <button onClick={() => act(m.id, "reject")} className="flex-1 bg-red-600 text-white px-2 py-1 rounded text-xs">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}