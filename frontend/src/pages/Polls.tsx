import { useState } from "react";
import { PieChart } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

export default function Polls() {
  const [search, setSearch] = useState("");
  const polls = [
    { id: 1, title: "Best Regional Coordinator?",          votes: "1,240", status: "Active" },
    { id: 2, title: "Next National Meeting Location?",     votes: "892",   status: "Closed" },
  ];
  const filtered = polls.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <PageHeader title="Polls" description="Active and past polls across the party." />
      <div className="space-y-4 max-w-md mx-auto">
        <Input placeholder="Search polls..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="space-y-3">
          {filtered.map(p => (
            <Card key={p.id} className="hover:border-accent transition-colors">
              <CardBody>
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-control bg-success/10"><PieChart className="w-5 h-5 text-success" /></div>
                    <div>
                      <h3 className="text-lg font-bold text-text">{p.title}</h3>
                      <p className="text-muted text-sm">{p.votes} votes</p>
                    </div>
                  </div>
                  <Badge tone={p.status === "Active" ? "success" : "neutral"}>{p.status}</Badge>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}

