import { useState } from "react";
import { CheckCircle2, XCircle, UserCheck } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

const REQUESTS = [
  { id: 1, name: "David Okello",   role: "New Member",      date: "Today",      status: "Pending" },
  { id: 2, name: "Sarah Namutebi", role: "Officer Request", date: "Yesterday",  status: "Pending" },
  { id: 3, name: "Peter Wanyama",  role: "New Member",      date: "2 days ago", status: "Pending" },
  { id: 4, name: "Grace Atim",     role: "New Member",      date: "3 days ago", status: "Pending" },
];

export default function AdminApprovals() {
  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader icon={<UserCheck className="w-5 h-5" />} title="Member Approvals" description="Review and approve new member requests." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REQUESTS.map((item, i) => (
          <Card key={item.id} className={`animate-stagger-${Math.min(i + 1, 4)}`}>
            <CardBody>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-success/10 text-success flex items-center justify-center font-bold text-lg">{item.name.charAt(0)}</div>
                <Badge tone="warning">{item.status}</Badge>
              </div>
              <h3 className="text-lg font-bold text-text mb-1">{item.name}</h3>
              <p className="text-muted text-sm mb-1">{item.role}</p>
              <p className="text-xs text-subtle mb-4">{item.date}</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1"><CheckCircle2 className="w-4 h-4" /> Approve</Button>
                <Button size="sm" variant="danger" className="flex-1"><XCircle className="w-4 h-4" /> Reject</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

