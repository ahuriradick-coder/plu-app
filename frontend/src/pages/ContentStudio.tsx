import { PageLayout } from "../components/PageLayout";
import { PenTool, Edit3 } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function ContentStudio() {
  const drafts = [
    { id: 1, title: "Draft: National Rally Speech",          type: "Speech", date: "Dec 10, 2026" },
    { id: 2, title: "Draft: Campaign Flyer Design",          type: "Design", date: "Dec 8, 2026" },
    { id: 3, title: "Draft: Press Release - Healthcare",     type: "Press",  date: "Dec 5, 2026" },
  ];

  return (
    <PageLayout
      title="Content Studio"
      icon={<PenTool className="w-5 h-5" />}
      color="#FFD400"
      data={drafts}
      onAddNew={() => alert("Create New Draft")}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-accent transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-control bg-accent/10">
                <Edit3 className="w-6 h-6 text-accent" />
              </div>
              <Badge tone="neutral">{item.type}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text mb-1">{item.title}</h3>
            <p className="text-sm text-subtle">{item.date}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

