import { PageLayout } from "../components/PageLayout";
import { ShieldAlert, Eye, CheckCircle2 } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function ReviewQueue() {
  const reports = [
    { id: 1, title: "Bribery at polling station", reporter: "Anonymous",  date: "Today",       severity: "High" },
    { id: 2, title: "Misuse of party funds",      reporter: "John Doe",   date: "Yesterday",   severity: "Medium" },
    { id: 3, title: "Voter intimidation",         reporter: "Jane Smith", date: "2 days ago",  severity: "High" },
  ];

  return (
    <PageLayout
      title="Review Queue"
      icon={<ShieldAlert className="w-5 h-5" />}
      color="#EF4444"
      data={reports}
      renderCard={(item) => (
        <Card key={item.id} className="border-l-4 border-l-error hover:bg-surface-alt transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-2">
              <Badge tone={item.severity === "High" ? "error" : "warning"}>{item.severity} Severity</Badge>
              <span className="text-xs text-subtle">{item.date}</span>
            </div>
            <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
            <p className="text-sm text-muted mb-4">Reported by: {item.reporter}</p>
            <div className="flex gap-2">
              <Button variant="secondary" className="flex-1" size="sm">
                <Eye className="w-4 h-4" /> View
              </Button>
              <Button className="flex-1" size="sm">
                <CheckCircle2 className="w-4 h-4" /> Resolve
              </Button>
            </div>
          </CardBody>
        </Card>
      )}
    />
  );
}
