import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function RetentionDashboard() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [model, setModel] = useState("");
  const [days, setDays] = useState(365);

  const load = async () => {
    try { const { data } = await api.get("/retention"); setPolicies(data.policies || []); } catch {}
  };
  useEffect(() => { load(); }, []);

  const add = async (e: any) => {
    e.preventDefault();
    await api.post("/retention", { targetModel: model, retentionDays: days });
    setModel(""); setDays(365); load();
  };

  const remove = async (id: string) => {
    await api.delete(`/retention/${id}`);
    load();
  };

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Data Retention Policies</h1>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input className="border p-2 rounded flex-1" placeholder="Model (e.g. AuditLog)" value={model} onChange={(e) => setModel(e.target.value)} />
        <input type="number" className="border p-2 rounded w-32" placeholder="Days" value={days} onChange={(e) => setDays(+e.target.value)} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </form>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-700">
            <th className="border p-2 text-left">Model</th>
            <th className="border p-2 text-left">Retention (days)</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {policies.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.targetModel}</td>
              <td className="border p-2">{p.retentionDays}</td>
              <td className="border p-2 text-center">
                <button onClick={() => remove(p.id)} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}