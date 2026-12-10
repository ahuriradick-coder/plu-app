import { PageLayout } from "../components/PageLayout";
import { Video, Play } from "lucide-react";

export default function LiveVideo() {
  const streams = [
    { id: 1, title: "National Chairman Address", viewers: 1250, status: "Live" },
    { id: 2, title: "Western Region Town Hall", viewers: 340, status: "Upcoming", time: "Today, 6 PM" },
    { id: 3, title: "Youth Wing Q&A", viewers: 0, status: "Recorded", time: "Yesterday" },
  ];

  return (
    <PageLayout
      title="Live Video"
      icon={<Video className="w-5 h-5" />}
      color="#EF4444"
      data={streams}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#EF4444] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${item.status === 'Live' ? 'bg-[#EF4444]/10' : 'bg-[#1E1E1E]'}`}>
              <Video className={`w-6 h-6 ${item.status === 'Live' ? 'text-[#EF4444]' : 'text-[#71717A]'}`} />
            </div>
            {item.status === 'Live' && (
              <span className="flex items-center gap-1 px-2 py-1 rounded text-xs font-bold bg-[#EF4444] text-white animate-pulse">
                <span className="w-2 h-2 rounded-full bg-white"></span> LIVE
              </span>
            )}
            {item.status === 'Upcoming' && (
              <span className="px-2 py-1 rounded text-xs font-bold bg-[#F59E0B]/10 text-[#F59E0B]">{item.status}</span>
            )}
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A1A1AA]">{item.status === 'Live' ? `${item.viewers} viewers` : item.time}</span>
            <button className="p-2 bg-[#EF4444] text-white rounded-full hover:bg-[#DC2626] transition-colors">
              <Play className="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>
      )}
    />
  );
}
