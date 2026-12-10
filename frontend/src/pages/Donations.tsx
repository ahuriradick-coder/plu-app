import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Plus, Download, Search } from "lucide-react";

export default function Donations() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const items = [{ id: 1, label: 'Donation from John', amount: 'UGX 50,000', date: 'Today' }, { id: 2, label: 'Payout to Jane', amount: 'UGX 20,000', date: 'Yesterday' }, { id: 3, label: 'Donation from Mike', amount: 'UGX 100,000', date: '2 days ago' }];

  const filteredItems = items.filter((item: any) => 
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336] transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6" style={{ color: "#00ba7c" }} />
            <h1 className="text-2xl font-extrabold text-white">Donations</h1>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-[#16181c] border border-[#333333] text-white rounded-full text-sm font-bold hover:bg-[#2f3336] flex items-center gap-2">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="px-4 py-2 text-black rounded-full text-sm font-bold hover:opacity-90 flex items-center gap-2" style={{ backgroundColor: "#00ba7c" }}>
            <Plus className="w-4 h-4" /> Add New
          </button>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71767b]" />
        <input
          type="text"
          placeholder="Search records..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-black border border-[#333333] rounded-lg text-white placeholder-[#666666] focus:outline-none focus:border-[#00ba7c]"
        />
      </div>

      {/* MAIN DATA RENDERER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filteredItems.length > 0 ? (
          filteredItems.map((item: any, i) => (
  <div key={i} className="p-5 bg-[#16181c] rounded-xl border border-[#333333] hover:border-[#00ba7c] transition-#00ba7cs flex items-center justify-between">
    <div>
      <h3 className="text-lg font-bold text-white">{item.label}</h3>
      <p className="text-[#71767b] text-sm">{item.date}</p>
    </div>
    <span className="text-xl font-bold text-[#00ba7c]">{item.amount}</span>
  </div>
))
        ) : (
          <div className="col-span-full text-center py-12 text-[#71767b]">
            No records found matching your search.
          </div>
        )}
      </div>
      
      <div className="p-6 bg-[#16181c] border border-[#333333] rounded-2xl">
        <h2 className="text-lg font-bold text-white mb-2">System Status</h2>
        <p className="text-[#71767b]">All systems operational. Last sync: Just now.</p>
      </div>
    </div>
  );
}
