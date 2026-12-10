import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, ArrowLeft, Download, Search } from "lucide-react";

export default function Docs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const docs = [
    { id: 1, title: "Getting Started", desc: "How to register and verify your PLU account." },
    { id: 2, title: "Reporting Corruption", desc: "Step-by-step guide to submitting a secure report." },
    { id: 3, title: "Admin Guide", desc: "Managing members, events, and approvals." },
  ];
  const filtered = docs.filter(d => d.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <BookOpen className="w-6 h-6 text-[#1d9bf0]" />
        <h1 className="text-2xl font-extrabold text-white">Documentation</h1>
      </div>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input type="text" placeholder="Search docs..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#1d9bf0]" />
      </div>
      <div className="space-y-4">
        {filtered.map(doc => (
          <div key={doc.id} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#1d9bf0] transition-colors">
            <h3 className="text-lg font-bold text-white">{doc.title}</h3>
            <p className="text-[#71767b] text-sm mt-1">{doc.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
