import { useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { Search, Clock, CheckCircle2, Shield, FileSearch } from "lucide-react";

export default function Track() {
  const [searched, setSearched] = useState(false);

  return (
    <PageHeader title="Track Report" description="Monitor your case progress">
      <div className="p-4 max-w-md mx-auto pb-32">
        
        <div className="bg-white p-2 rounded-xl border border-gray-200 shadow-sm flex gap-2 mb-8">
          <input type="text" placeholder="Enter Case ID (e.g. PLU-CORR-8924)" className="flex-1 p-3 bg-transparent text-gray-900 focus:outline-none text-sm font-mono uppercase" />
          <button onClick={() => setSearched(true)} className="px-5 bg-gray-900 text-white font-bold rounded-lg flex items-center justify-center"><Search size={20} /></button>
        </div>

        {searched && (
          <div className="animate-fade-in-up">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                <div>
                  <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-1">Case ID</p>
                  <p className="font-mono font-bold text-lg text-gray-900">PLU-CORR-8924</p>
                </div>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full border border-orange-200">UNDER REVIEW</span>
              </div>
              <p className="text-sm text-gray-600">Bribery / Kickbacks</p>
              <p className="text-xs text-gray-400 mt-1">Submitted on Oct 24, 2026 at 10:00 AM</p>
            </div>

            <h3 className="text-sm font-bold text-gray-900 mb-4 px-2">Investigation Timeline</h3>
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-green-500 before:via-orange-500 before:to-gray-200">
                
                <div className="relative flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-green-500 text-white shrink-0 z-10 shadow-sm"><CheckCircle2 size={18} /></div>
                  <div><p className="font-bold text-sm text-gray-900">Report Received</p><p className="text-xs text-gray-500">System encrypted and assigned Case ID.</p></div>
                </div>

                <div className="relative flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-green-500 text-white shrink-0 z-10 shadow-sm"><CheckCircle2 size={18} /></div>
                  <div><p className="font-bold text-sm text-gray-900">Initial Review</p><p className="text-xs text-gray-500">Integrity Committee verified the evidence.</p></div>
                </div>

                <div className="relative flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-orange-500 text-white shrink-0 z-10 shadow-sm animate-pulse"><Clock size={18} /></div>
                  <div><p className="font-bold text-sm text-gray-900">Active Investigation</p><p className="text-xs text-gray-500">Assigned to regional field officers.</p></div>
                </div>

                <div className="relative flex items-center gap-4 opacity-50">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-gray-200 text-gray-500 shrink-0 z-10 shadow-sm"><Shield size={18} /></div>
                  <div><p className="font-bold text-sm text-gray-900">Resolution</p><p className="text-xs text-gray-500">Action taken and case closed.</p></div>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </PageHeader>
  );
}
