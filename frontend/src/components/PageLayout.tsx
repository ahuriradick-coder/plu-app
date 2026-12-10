import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Download, Search } from "lucide-react";
import React, { useState } from "react";
import { PageHeader } from "./ui/PageHeader";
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
      {/* Use the SAME PageHeader as Dashboard */}
      <PageHeader
        title={title}
        description={`${filteredData.length} items available`}
        icon={icon}
        actions={
          <>
            <Button variant="secondary" size="md" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            {onExport && (
              <Button variant="secondary" size="md" onClick={onExport}>
                <Download className="w-4 h-4" /> Export
              </Button>
            )}
            {onAddNew && (
              <Button variant="danger" size="md" onClick={onAddNew}>
                <Plus className="w-4 h-4" /> Add New
              </Button>
            )}
          </>
        }
      />

      {/* SEARCH BAR */}
      <div className="mb-8">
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

      {/* DATA GRID */}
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
