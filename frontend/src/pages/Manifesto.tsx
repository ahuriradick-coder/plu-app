import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, ArrowLeft, Download, Search } from "lucide-react";

export default function Manifesto() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const chapters = [
    { id: 1, title: "Chapter 1: The Foundation", desc: "Building a united and prosperous Uganda." },
    { id: 2, title: "Chapter 2: Economic Growth", desc: "Empowering local businesses and agriculture." },
    { id: 3, title: "Chapter 3: Social Welfare", desc: "Accessible healthcare and education for all." },
  ];
  const filtered = chapters.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <FileText className="w-6 h-6 text-[#FFD400]" />
        <h1 className="text-2xl font-extrabold text-white">PLU Manifesto</h1>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input type="text" placeholder="Search chapters..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#FFD400]" />
      </div>
      <div className="space-y-4">
        {filtered.map(chapter => (
          <div key={chapter.id} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#FFD400] transition-colors">
            <h3 className="text-lg font-bold text-white">{chapter.title}</h3>
            <p className="text-[#71767b] text-sm mt-1">{chapter.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
