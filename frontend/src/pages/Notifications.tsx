import { useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { Bell, ShieldAlert, Award, FileText, CheckCheck, Trash2 } from "lucide-react";

export default function Notifications() {
  const [filter, setFilter] = useState<"all" | "alerts" | "system">("all");
  const [notifs, setNotifs] = useState([
    { id: 1, type: "alert", title: "Urgent: Security Alert", desc: "New directive from National Office regarding election integrity.", time: "2 hours ago", read: false },
    { id: 2, type: "system", title: "You earned 50 points", desc: "Community Cleanup — Sewa Selfie approved.", time: "2 days ago", read: true },
    { id: 3, type: "alert", title: "New Officer Appointed", desc: "Okot Michael appointed Northern Region Coordinator.", time: "3 days ago", read: true },
    { id: 4, type: "system", title: "Profile Verified", desc: "Your ID card has been successfully verified.", time: "1 week ago", read: true },
  ]);

  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, read: true })));
  const clearAll = () => setNotifs([]);

  const filteredNotifs = notifs.filter(n => filter === "all" || n.type === filter);

  return (
    <PageHeader title="Notifications" description="Your alerts and updates">
      <div className="p-4 max-w-md mx-auto pb-32">
        
        {/* Action Buttons */}
        <div className="flex justify-between items-center mb-6 px-2">
          <button onClick={markAllRead} className="text-xs font-bold text-gray-900 flex items-center gap-1 hover:text-[#E5B800] transition-colors">
            <CheckCheck size={16} /> Mark all read
          </button>
          <button onClick={clearAll} className="text-xs font-bold text-red-500 flex items-center gap-1 hover:text-red-700 transition-colors">
            <Trash2 size={16} /> Clear all
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {(["all", "alerts", "system"] as const).map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-colors ${
                filter === f ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="flex flex-col gap-3">
          {filteredNotifs.length === 0 ? (
            <div className="text-center py-12">
              <Bell size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">No notifications here.</p>
            </div>
          ) : (
            filteredNotifs.map(n => (
              <div 
                key={n.id} 
                className={`p-4 rounded-2xl border transition-all ${
                  n.read ? "bg-white border-gray-100 shadow-sm" : "bg-blue-50/50 border-blue-100 shadow-md"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-full shrink-0 ${
                    n.type === 'alert' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {n.type === 'alert' ? <ShieldAlert size={20} /> : <Award size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`text-sm font-bold truncate ${n.read ? "text-gray-700" : "text-gray-900"}`}>{n.title}</h3>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5 ml-2"></span>}
                    </div>
                    <p className={`text-xs leading-relaxed ${n.read ? "text-gray-500" : "text-gray-700 font-medium"}`}>{n.desc}</p>
                    <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider">{n.time}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </PageHeader>
  );
}
