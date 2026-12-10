import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function PublicStats() {
  const [s, setS] = useState<any>(null);
  useEffect(() => {
    api.get("/stats").then(r => setS(r.data)).catch(() => setS({}));
  }, []);
  if (!s) return <div className="p-8">Loading…</div>;
  const cards = [
    ["Members", s.members ?? 0],
    ["Officers", s.officers ?? 0],
    ["Events", s.events ?? 0],
    ["Cases Resolved", s.casesResolved ?? 0],
  ];
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">PLU Transparency Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map(([label, val]) => (
          <div key={label as string} className="bg-white border rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-600">{val as number}</div>
            <div className="text-gray-600 text-sm mt-1">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}