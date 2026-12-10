import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Search } from "lucide-react";

export default function ConflictOfInterest() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const reports = [
    { id: 1, name: "John Doe", role: "Chairman", status: "Disclosed" },
    { id: 2, name: "Jane Smith", role: "Secretary", status: "Pending" },
  ];
  const filtered = reports.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <AlertTriangle className="w-6 h-6 text-[#f4212e]" />
        <h1 className="text-2xl font-extrabold text-white">Conflict of Interest</h1>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input type="text" placeholder="Search reports..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#f4212e]" />
      </div>
      <div className="space-y-4">
        {filtered.map(r => (
          <div key={r.id} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#f4212e] transition-colors flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">{r.name}</h3>
              <p className="text-[#71767b] text-sm">{r.role}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.status === 'Disclosed' ? 'bg-[#00ba7c]/20 text-[#00ba7c]' : 'bg-[#f4212e]/20 text-[#f4212e]'}`}>
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
