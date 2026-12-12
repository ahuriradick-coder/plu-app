import { PageHeader } from "../components/ui/PageHeader";
import { Search, UserCheck, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export default function Members() {
  const [search, setSearch] = useState("");
  
  const mockMembers = [
    { name: "PLU System Administrator", pc: "PC-100019", phone: "+2560784349664", location: "MBARARA", status: "ACTIVE", isAdmin: true },
    { name: "Ahurira Dick", pc: "PC-100018", phone: "+2560792882013", location: "Kampala", status: "TENTATIVE", isAdmin: false },
    { name: "Okot Michael", pc: "PC-100017", phone: "+2560763205203", location: "Gulu", status: "ACTIVE", isAdmin: false },
  ];

  const filtered = mockMembers.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.pc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageHeader title="Members" description="PLU Directory">
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-32">
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or PC Number..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-sm"
          />
        </div>

        {/* Directory List */}
        <div className="flex flex-col gap-3">
          {filtered.map((m, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex items-start gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${m.isAdmin ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-50 text-blue-600'}`}>
                <UserCheck size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-gray-900 truncate">{m.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${m.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {m.status}
                  </span>
                </div>
                <p className="text-xs font-mono text-gray-500 mb-2">{m.pc}</p>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Phone size={12}/> {m.phone}</span>
                  <span className="flex items-center gap-1"><MapPin size={12}/> {m.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageHeader>
  );
}
