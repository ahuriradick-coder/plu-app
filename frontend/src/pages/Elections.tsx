import { useState, useEffect } from "react";
import { api } from "../lib/api";
export default function Elections() {
  const [candidates, setCandidates] = useState<any[]>([]);
  useEffect(() => { api.get("/elections/candidates").then(r => setCandidates(r.data.candidates || [])); }, []);
  const vote = async (id: string) => { await api.post("/elections/vote", { candidateId: id, position: "chairperson" }); alert("Voted!"); };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">E-Elections</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {candidates.map(c => (
          <div key={c.id} className="border rounded p-4">
            <h3 className="font-bold">{c.fullName}</h3>
            <p className="text-sm text-gray-500">{c.manifesto || "No manifesto"}</p>
            <button onClick={() => vote(c.id)} className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">Vote</button>
          </div>
        ))}
      </div>
    </div>
  );
}