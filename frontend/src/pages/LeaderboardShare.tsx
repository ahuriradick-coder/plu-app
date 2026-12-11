import { PageLayout } from "../components/PageLayout";
import { Trophy, Medal } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function LeaderboardShare() {
  const leaders = [
    { id: 1, name: "Alice Ochieng",  points: "12,450", rank: 1, region: "Central" },
    { id: 2, name: "Bob Kamya",      points: "11,200", rank: 2, region: "Eastern" },
    { id: 3, name: "Carol Namono",   points: "10,800", rank: 3, region: "Northern" },
    { id: 4, name: "David Okello",   points: "9,400",  rank: 4, region: "Western" },
  ];

  return (
    <PageLayout
      title="Top Cadres Leaderboard"
      icon={<Trophy className="w-5 h-5" />}
      color="#FFD400"
      data={leaders}
      renderCard={(item) => (
        <Card key={item.id} className={"relative overflow-hidden hover:border-accent transition-colors " + (item.rank <= 3 ? "border-brand-yellow/50" : "")}>
          <CardBody>
            {item.rank <= 3 && (
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Trophy className="w-24 h-24 text-brand-yellow" />
              </div>
            )}
            <div className="flex items-center gap-4 relative z-10">
              <div className={"w-14 h-14 rounded-full flex items-center justify-center font-extrabold text-xl " + (item.rank === 1 ? "bg-brand-yellow text-brand-black" : item.rank <= 3 ? "bg-brand-yellow/20 text-accent" : "bg-surface-alt text-muted")}>
                #{item.rank}
              </div>
              <div>
                <h3 className="text-lg font-bold text-text">{item.name}</h3>
                <p className="text-muted text-sm">{item.region} Region</p>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-end relative z-10">
              <div>
                <p className="text-xs text-subtle uppercase font-bold tracking-wider">Points</p>
                <p className="text-2xl font-extrabold text-accent">{item.points}</p>
              </div>
              {item.rank <= 3 && <Medal className="w-8 h-8 text-accent" />}
            </div>
          </CardBody>
        </Card>
      )}
    />
  );
}

