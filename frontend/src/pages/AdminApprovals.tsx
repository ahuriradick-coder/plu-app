import { PageLayout } from "../components/PageLayout";
import { CheckCircle2, XCircle, UserCheck } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function AdminApprovals() {
  const requests = [
    { id: 1, name: "David Okello",   role: "New Member",      date: "Today",       status: "Pending" },
    { id: 2, name: "Sarah Namutebi", role: "Officer Request", date: "Yesterday",   status: "Pending" },
    { id: 3, name: "Peter Wanyama",  role: "New Member",      date: "2 days ago",  status: "Pending" },
  ];

  return (
    <PageLayout
      title="Member Approvals"
      icon={<UserCheck className="w-5 h-5" />}
      color="#10B981"
      data={requests}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-success transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center text-success font-bold text-lg">
                {item.name.charAt(0)}
              </div>
              <Badge tone="warning">{item.status}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text mb-1">{item.name}</h3>
            <p className="text-muted text-sm mb-1">{item.role}</p>
            <p className="text-xs text-subtle mb-4">{item.date}</p>
            <div className="flex gap-2">
              <Button className="flex-1" size="sm">
                <CheckCircle2 className="w-4 h-4" /> Approve
              </Button>
              <Button variant="danger" className="flex-1" size="sm">
                <XCircle className="w-4 h-4" /> Reject
              </Button>
            </div>
          </CardBody>
        </Card>
      )}
    />
  );
}
