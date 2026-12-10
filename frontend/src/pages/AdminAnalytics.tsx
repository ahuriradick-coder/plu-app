import { PageLayout } from "../components/PageLayout";
import { BarChart, TrendingUp } from "lucide-react";

export default function AdminAnalytics() {
  const metrics = [
    { id: 1, title: "New Members (30d)", value: "2,450", trend: "+15%", color: "#10B981" },
    { id: 2, title: "Active Cadres", value: "8,120", trend: "+5%", color: "#3B82F6" },
    { id: 3, title: "Reports Resolved", value: "142", trend: "+22%", color: "#8B5CF6" },
    { id: 4, title: "Event Attendance", value: "12,300", trend: "-2%", color: "#F59E0B" },
    { id: 5, title: "Endorsements", value: "4,200", trend: "+8%", color: "#EF4444" },
    { id: 6, title: "Retention Rate", value: "94%", trend: "+1%", color: "#FFD400" },
  ];

  return (
    <PageLayout
      title="National Analytics"
      icon={<BarChart className="w-5 h-5" />}
      color="#3B82F6"
      data={metrics}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3B82F6] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl" style={{ backgroundColor: `${item.color}15` }}>
              <TrendingUp className="w-6 h-6" style={{ color: item.color }} />
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded ${item.trend.startsWith('+') ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>
              {item.trend}
            </span>
          </div>
          <p className="text-[#A1A1AA] text-sm font-medium">{item.title}</p>
          <p className="text-3xl font-extrabold text-white mt-1">{item.value}</p>
        </div>
      )}
    />
  );
}
