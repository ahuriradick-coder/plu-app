import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Docs() {
  const [docs, setDocs] = useState<any[]>([]);
  useEffect(() => { api.get("/docs").then(r => setDocs(Array.isArray(r.data) ? r.data : [])).catch(() => setDocs([])); }, []);
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Public Documents</h1>
      {docs.length === 0 && <p className="text-gray-500">No documents published yet.</p>}
      <ul className="space-y-3">
        {docs.map((d) => (
          <li key={d.id} className="border rounded-lg p-4 flex justify-between items-center">
            <div><div className="font-semibold">{d.title}</div><div className="text-sm text-gray-500">{d.description}</div></div>
            <a href={d.url} target="_blank" rel="noreferrer" className="text-blue-600 underline text-sm">Open</a>
          </li>
        ))}
      </ul>
    </div>
  );
}