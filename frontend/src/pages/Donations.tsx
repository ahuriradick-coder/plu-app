import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Search } from "lucide-react";

export default function Donations() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const transactions = [
    { id: 1, donor: "Anonymous", amount: "UGX 100,000", date: "Today" },
    { id: 2, donor: "John Doe", amount: "UGX 50,000", date: "Yesterday" },
    { id: 3, donor: "Jane Smith", amount: "UGX 20,000", date: "2 days ago" },
  ];
  const filtered = transactions.filter(t => t.donor.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <Heart className="w-6 h-6 text-[#00ba7c]" />
        <h1 className="text-2xl font-extrabold text-white">Donations</h1>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input type="text" placeholder="Search donations..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#00ba7c]" />
      </div>
      <div className="space-y-4">
        {filtered.map(t => (
          <div key={t.id} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#00ba7c] transition-colors flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-white">{t.donor}</h3>
              <p className="text-[#71767b] text-sm">{t.date}</p>
            </div>
            <span className="text-xl font-bold text-[#00ba7c]">{t.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
