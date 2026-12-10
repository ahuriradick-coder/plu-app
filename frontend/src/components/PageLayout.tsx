import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Download, Search } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/Button";

interface PageLayoutProps {
  title: string;
  icon: React.ReactNode;
  color: string;  // kept for API compatibility — used as an accent tint only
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
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-control bg-surface border border-border hover:bg-surface-alt transition-colors shrink-0"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-text" />
          </button>
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="p-2 rounded-control shrink-0"
              style={{ backgroundColor: `${color}15`, color: color }}
            >
              {icon}
            </div>
            <h1 className="text-2xl font-extrabold text-text truncate">{title}</h1>
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          {onExport && (
            <Button variant="secondary" size="sm" onClick={onExport}>
              <Download className="w-4 h-4" /> Export
            </Button>
          )}
          {onAddNew && (
            <Button size="sm" onClick={onAddNew}>
              <Plus className="w-4 h-4" /> Add New
            </Button>
          )}
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-subtle pointer-events-none" />
        <input
          type="text"
          placeholder={`Search ${title.toLowerCase()}...`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 h-11 bg-surface border border-border rounded-control text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition"
        />
      </div>

      {/* DATA GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => renderCard(item, index))
        ) : (
          <div className="col-span-full py-12 text-center text-muted">
            No records found matching your search.
          </div>
        )}
      </div>

    </div>
  );
}
