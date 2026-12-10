import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Download, Search, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/Button";

interface PageLayoutProps {
  title: string;
  icon: React.ReactNode;
  color: string;
  data: any[];
  renderCard: (item: any, index: number) => React.ReactNode;
  onAddNew?: () => void;
  onExport?: () => void;
}

export function PageLayout({
  title, icon, color, data, renderCard, onAddNew, onExport,
}: PageLayoutProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredData = data.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-page-in pb-10">

      {/* ====== GRADIENT HERO HEADER ====== */}
      <div className="relative mb-8 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 shimmer-bg" style={{ background: "var(--plu-grad-hero)", backgroundSize: "300% 300%" }} />
        <div className="relative px-6 sm:px-10 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 text-white">
          
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm shrink-0 shadow-lg hidden sm:block">
              {icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-white/90" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/90">PLU Command</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm mb-1">{title}</h1>
              <p className="text-[14px] text-white/90 font-medium">
                {filteredData.length} {filteredData.length === 1 ? "item" : "items"} available
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button onClick={() => navigate(-1)} className="bg-white/20 backdrop-blur-sm text-white px-4 py-2.5 rounded-xl hover:bg-white/30 transition-all border border-white/30 flex items-center gap-2 font-semibold text-sm">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            {onExport && (
              <button onClick={onExport} className="bg-white/20 backdrop-blur-sm text-white px-4 py-2.5 rounded-xl hover:bg-white/30 transition-all border border-white/30 flex items-center gap-2 font-semibold text-sm">
                <Download className="w-4 h-4" /> Export
              </button>
            )}
            {onAddNew && (
              <button onClick={onAddNew} className="bg-[#FF0033] text-white font-bold px-4 py-2.5 rounded-xl hover:bg-[#E6002E] active:scale-95 transition-all shadow-lg flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4" /> Add New
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ====== SEARCH BAR ====== */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-subtle pointer-events-none" />
          <input
            type="text"
            placeholder={`Search ${title.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-surface border border-border rounded-xl text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm"
          />
        </div>
      </div>

      {/* ====== DATA GRID ====== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => renderCard(item, index))
        ) : (
          <div className="col-span-full py-16 text-center bg-surface rounded-2xl border border-border">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-surface-alt flex items-center justify-center">
              <Search className="w-8 h-8 text-subtle" />
            </div>
            <p className="font-bold text-text mb-1">No items found</p>
            <p className="text-sm text-muted">Try adjusting your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
