import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Download, Search } from "lucide-react";
import React, { useState } from "react";

interface PageLayoutProps {
  title: string;
  icon: React.ReactNode;
  color: string;
  data: any[];
  renderCard: (item: any, index: number) => React.ReactNode;
  onAddNew?: () => void;
  onExport?: () => void;
}

export function PageLayout({ title, icon, color, data, renderCard, onAddNew, onExport }: PageLayoutProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredData = data.filter((item) => 
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-2 bg-[#121212] rounded-full border border-[#27272A] hover:bg-[#1E1E1E] transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15`, color: color }}>
              {icon}
            </div>
            <h1 className="text-2xl font-extrabold text-white">{title}</h1>
          </div>
        </div>
        
        <div className="flex gap-2">
          {onExport && (
            <button onClick={onExport} className="px-4 py-2 bg-[#121212] border border-[#27272A] text-white rounded-xl text-sm font-bold hover:bg-[#1E1E1E] flex items-center gap-2 transition-all">
              <Download className="w-4 h-4" /> Export
            </button>
          )}
          {onAddNew && (
            <button onClick={onAddNew} className="px-4 py-2 text-black rounded-xl text-sm font-bold hover:opacity-90 flex items-center gap-2 transition-all" style={{ backgroundColor: color }}>
              <Plus className="w-4 h-4" /> Add New
            </button>
          )}
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#71717A]" />
        <input
          type="text"
          placeholder={`Search ${title.toLowerCase()}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[#121212] border border-[#27272A] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#FFD400] focus:ring-1 focus:ring-[#FFD400] transition-all"
        />
      </div>

      {/* DATA GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => renderCard(item, index))
        ) : (
          <div className="col-span-full py-12 text-center text-[#71717A]">
            No records found matching your search.
          </div>
        )}
      </div>

    </div>
  );
}
