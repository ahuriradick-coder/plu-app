import { PageLayout } from "../components/PageLayout";
import { ThumbsUp, TrendingUp } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Endorse() {
  const leaders = [
    { id: 1,  name: "Kainerugaba Muhoozi", role: "National Chairman Candidate",    endorsements: 12480, region: "Central"  },
    { id: 2,  name: "Justine Lumumba",     role: "Secretary General Candidate",    endorsements: 11230, region: "Central"  },
    { id: 3,  name: "Balaam Barugahara",   role: "Youth Coordinator Candidate",    endorsements: 9870,  region: "Central"  },
    { id: 4,  name: "Sarah Nanyondo",      role: "Women's League Candidate",       endorsements: 8450,  region: "Central"  },
    { id: 5,  name: "Michael Okello",      role: "Treasurer Candidate",            endorsements: 7320,  region: "Northern" },
    { id: 6,  name: "Mary Aciro",          role: "Legal Advisor Candidate",        endorsements: 6890,  region: "Northern" },
    { id: 7,  name: "Wanyama Peter",       role: "Eastern Coordinator Candidate",  endorsements: 6240,  region: "Eastern"  },
    { id: 8,  name: "Atim Grace",          role: "Western Coordinator Candidate",  endorsements: 5820,  region: "Western"  },
    { id: 9,  name: "Nakato Sarah",        role: "Kampala Metro Candidate",        endorsements: 5140,  region: "Central"  },
    { id: 10, name: "Ssemakula David",     role: "District Chair Candidate",       endorsements: 4380,  region: "Central"  },
    { id: 11, name: "Odongo Patrick",      role: "Northern Chair Candidate",       endorsements: 3920,  region: "Northern" },
    { id: 12, name: "Tumwebaze Alice",     role: "Western Chair Candidate",        endorsements: 3410,  region: "Western"  },
  ];

  return (
    <PageLayout
      title="Endorse Leaders"
      icon={<ThumbsUp className="w-5 h-5" />}
      color="#8B5CF6"
      data={leaders}
      renderCard={(item, i) => (
        <Card key={item.id} className={"card-lift animate-stagger-" + Math.min(i + 1, 6) + " group"}>
          <CardBody>
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center font-extrabold text-lg ring-2 ring-accent/20">
                {item.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase()}
              </div>
              <Badge tone="neutral">{item.region}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text group-hover:text-accent transition-colors">{item.name}</h3>
            <p className="text-accent text-sm font-semibold mb-3">{item.role}</p>
            <div className="flex items-center gap-1 text-sm text-muted mb-4">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="font-bold text-text tabular-nums">{item.endorsements.toLocaleString()}</span>
              <span>endorsements</span>
            </div>
            <Button className="w-full btn-press">
              <ThumbsUp className="w-4 h-4" /> Endorse
            </Button>
          </CardBody>
        </Card>
      )}
    />
  );
}
