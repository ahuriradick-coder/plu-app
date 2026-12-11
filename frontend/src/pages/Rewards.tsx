import { Award, Gift, Trophy, Star } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Rewards() {
  const balance = 2500;
  const history = [
    { id: 1, label: "Community Cleanup",  points: "+50",  date: "Dec 8, 2026", type: "earned" },
    { id: 2, label: "Voter Education",    points: "+100", date: "Dec 5, 2026", type: "earned" },
    { id: 3, label: "Redeemed Gift Card", points: "-500", date: "Dec 1, 2026", type: "spent" },
    { id: 4, label: "Weekly Bonus",       points: "+25",  date: "Nov 28, 2026", type: "earned" },
  ];

  const items = [
    { id: 1, name: "PLU T-Shirt",    cost: 800,  icon: Gift },
    { id: 2, name: "Event Ticket",   cost: 1200, icon: Star },
    { id: 3, name: "Leadership Pin", cost: 500,  icon: Trophy },
  ];

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader
        icon={<Award className="w-5 h-5" />}
        title="Rewards"
        description="Earn points through participation, redeem for real rewards."
      />

      <Card className="mb-4 bg-gradient-to-br from-accent/5 to-surface border-accent/30">
        <CardBody>
          <p className="text-xs uppercase font-bold text-accent tracking-wider mb-1">Available Balance</p>
          <p className="text-4xl font-extrabold text-text tabular-nums mb-4">{balance.toLocaleString()} <span className="text-lg text-muted">pts</span></p>
          <Badge tone="success">+175 this month</Badge>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card>
          <CardBody>
            <h2 className="text-sm font-bold text-text mb-4 flex items-center gap-2">
              <Gift className="w-4 h-4 text-accent" /> Redeem Points
            </h2>
            <div className="space-y-2">
              {items.map(it => (
                <div key={it.id} className="flex items-center justify-between p-3 rounded-control bg-surface-alt border border-border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-accent/10">
                      <it.icon className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-bold text-text text-sm">{it.name}</p>
                      <p className="text-xs text-muted">{it.cost} pts</p>
                    </div>
                  </div>
                  <Button size="sm" variant="secondary" disabled={balance < it.cost}>
                    Redeem
                  </Button>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2 className="text-sm font-bold text-text mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" /> Recent Activity
            </h2>
            <div className="space-y-2">
              {history.map(h => (
                <div key={h.id} className="flex items-center justify-between p-3 rounded-control border border-border">
                  <div>
                    <p className="font-bold text-text text-sm">{h.label}</p>
                    <p className="text-xs text-muted">{h.date}</p>
                  </div>
                  <span className={"font-bold text-sm tabular-nums " + (h.type === "earned" ? "text-success" : "text-error")}>
                    {h.points}
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}



