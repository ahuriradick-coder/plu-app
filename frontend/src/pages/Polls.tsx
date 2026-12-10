import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PieChart, ArrowLeft, Search } from "lucide-react";

export default function Polls() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const polls = [
    { id: 1, title: "Best Regional Coordinator?", votes: "1,240", status: "Active" },
    { id: 2, title: "Next National Meeting Location?", votes: "892", status: "Closed" },
  ];
  const filtered = polls.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <PieChart className="w-6 h-6 text-[#00ba7c]" />
        <h1 className="text-2xl font-extrabold text-white">Polls</h1>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input type="text" placeholder="Search polls..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#00ba7c]" />
      </div>
      <div className="space-y-4">
        {filtered.map(p => (
          <div key={p.id} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#00ba7c] transition-colors flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-white">{p.title}</h3>
              <p className="text-[#71767b] text-sm">{p.votes} votes</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.status === 'Active' ? 'bg-[#00ba7c]/20 text-[#00ba7c]' : 'bg-[#71767b]/20 text-[#71767b]'}`}>
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
