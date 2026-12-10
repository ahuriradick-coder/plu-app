import { PageLayout } from "../components/PageLayout";
import { Trophy, Medal } from "lucide-react";

export default function LeaderboardShare() {
  const leaders = [
    { id: 1, name: "Alice Ochieng", points: "12,450", rank: 1, region: "Central" },
    { id: 2, name: "Bob Kamya", points: "11,200", rank: 2, region: "Eastern" },
    { id: 3, name: "Carol Namono", points: "10,800", rank: 3, region: "Northern" },
    { id: 4, name: "David Okello", points: "9,400", rank: 4, region: "Western" },
  ];

  return (
    <PageLayout
      title="Top Cadres Leaderboard"
      icon={<Trophy className="w-5 h-5" />}
      color="#FFD400"
      data={leaders}
      renderCard={(item) => (
        <div key={item.id} className={`bg-[#121212] border ${item.rank <= 3 ? 'border-[#FFD400]/50' : 'border-[#27272A]'} rounded-2xl p-6 hover:border-[#FFD400] transition-all relative overflow-hidden`}>
          {item.rank <= 3 && (
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Trophy className="w-24 h-24 text-[#FFD400]" />
            </div>
          )}
          <div className="flex items-center gap-4 relative z-10">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-xl ${item.rank === 1 ? 'bg-[#FFD400] text-black' : item.rank <= 3 ? 'bg-[#FFD400]/20 text-[#FFD400]' : 'bg-[#1E1E1E] text-[#A1A1AA]'}`}>
              #{item.rank}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{item.name}</h3>
              <p className="text-[#A1A1AA] text-sm">{item.region} Region</p>
            </div>
          </div>
          <div className="mt-6 flex justify-between items-end relative z-10">
            <div>
              <p className="text-xs text-[#71717A] uppercase font-bold tracking-wider">Points</p>
              <p className="text-2xl font-extrabold text-[#FFD400]">{item.points}</p>
            </div>
            {item.rank <= 3 && <Medal className="w-8 h-8 text-[#FFD400]" />}
          </div>
        </div>
      )}
    />
  );
}
