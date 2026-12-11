import { useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { Search, Clock, CheckCircle2, Shield } from "lucide-react";

export default function Track() {
  const [searched, setSearched] = useState(false);

  return (
    <PageHeader title="Track Report" description="Check the status of your submission">
      <div className="p-4 max-w-md mx-auto pb-28">
        <div className="flex gap-2 mb-6">
          <input type="text" placeholder="Enter Case Number (e.g. PLU-CORR-8924)" className="flex-1 p-4 rounded-xl border border-border bg-surface text-text focus:outline-none focus:border-accent" />
          <button onClick={() => setSearched(true)} className="px-6 bg-[#E5B800] text-black font-bold rounded-xl"><Search size={20} /></button>
        </div>

        {searched && (
          <div className="bg-surface border border-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
              <div>
                <p className="text-xs text-muted font-bold mb-1">CASE NUMBER</p>
                <p className="font-mono font-bold text-text">PLU-CORR-8924</p>
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">UNDER REVIEW</span>
            </div>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-green-500 bg-green-50 text-green-500 shrink-0 z-10"><CheckCircle2 size={18} /></div>
                <div className="w-[calc(100%-4rem)] ml-4"><p className="font-bold text-sm text-text">Report Received</p><p className="text-xs text-muted">Oct 24, 10:00 AM</p></div>
              </div>
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-orange-500 bg-orange-50 text-orange-500 shrink-0 z-10"><Clock size={18} /></div>
                <div className="w-[calc(100%-4rem)] ml-4"><p className="font-bold text-sm text-text">Under Investigation</p><p className="text-xs text-muted">Pending forensic review</p></div>
              </div>
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-border bg-surface text-muted shrink-0 z-10"><Shield size={18} /></div>
                <div className="w-[calc(100%-4rem)] ml-4"><p className="font-bold text-sm text-muted">Resolution</p><p className="text-xs text-subtle">Awaiting final report</p></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageHeader>
  );
}
