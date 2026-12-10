import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function Elections() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [position, setPosition] = useState("chairperson");
  const [voted, setVoted] = useState<Record<string, boolean>>({});
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const positions = ["chairperson", "vice-chairperson", "secretary", "treasurer", "organizer"];

  const load = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/elections/candidates");
      setCandidates(data.candidates || []);
    } catch (e: any) {
      setMsg("Failed to load candidates: " + (e?.response?.data?.error || e.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const vote = async (candidateId: string) => {
    try {
      await api.post("/elections/vote", { candidateId, position });
      setVoted({ ...voted, [position]: true });
      setMsg(`Voted for ${position}`);
    } catch (e: any) {
      setMsg(e?.response?.data?.error || "Vote failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">E-Elections</h1>
      <p className="text-gray-500 mb-4">Cast your vote for each position. One vote per position.</p>

      {msg && <div className="p-3 mb-4 bg-blue-100 dark:bg-blue-900 rounded">{msg}</div>}

      <div className="mb-6">
        <label className="block mb-2 font-semibold">Position:</label>
        <select
          className="border p-2 rounded w-full"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        >
          {positions.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {voted[position] && (
        <div className="p-3 mb-4 bg-green-100 dark:bg-green-900 rounded">
          ✅ You've already voted for {position}
        </div>
      )}

      {loading && <p>Loading candidates...</p>}
      {!loading && candidates.length === 0 && (
        <p className="text-gray-500">No candidates registered for this election yet.</p>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {candidates.map((c) => (
          <div key={c.id} className="border rounded p-4 bg-white dark:bg-gray-800">
            {c.photoUrl && <img src={c.photoUrl} alt={c.fullName} className="w-full h-40 object-cover rounded mb-2" />}
            <h3 className="font-bold">{c.fullName}</h3>
            <p className="text-sm text-gray-500 mb-2">{c.pcNo}</p>
            <p className="text-sm mb-3">{c.manifesto || "No manifesto provided."}</p>
            <button
              onClick={() => vote(c.id)}
              disabled={voted[position]}
              className="w-full bg-blue-600 text-white px-3 py-2 rounded disabled:opacity-50"
            >
              {voted[position] ? "Voted" : `Vote for ${position}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}