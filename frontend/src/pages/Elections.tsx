import { PageLayout } from "../components/PageLayout";
import { Vote } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Elections() {
  const candidates = [
    { id: 1, name: "John Doe",     role: "National Chairman",  status: "Active" },
    { id: 2, name: "Jane Smith",   role: "Secretary General",  status: "Active" },
    { id: 3, name: "Mike Johnson", role: "Treasurer",          status: "Pending" },
  ];

  return (
    <PageLayout
      title="Elections"
      icon={<Vote className="w-5 h-5" />}
      color="#FFD400"
      data={candidates}
      onAddNew={() => alert("Open Add Candidate Modal")}
      onExport={() => alert("Exporting CSV...")}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-info transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-info/10 flex items-center justify-center text-info font-bold text-lg">
                {item.name.charAt(0)}
              </div>
              <Badge tone={item.status === "Active" ? "success" : "warning"}>{item.status}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text mb-1">{item.name}</h3>
            <p className="text-muted text-sm mb-4">{item.role}</p>
            <Button variant="secondary" className="w-full" size="sm">
              View Profile
            </Button>
          </CardBody>
        </Card>
      )}
    />
  );
}

