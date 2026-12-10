import { AlertCircle, FileText, Shield } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Report() {
  const reports = [
    { id: 1, type: "General Concern",   date: "Dec 8, 2026", status: "Under Review" },
    { id: 2, type: "Membership Issue",  date: "Dec 2, 2026", status: "Resolved" },
  ];

  return (
    <div className="animate-page-in">
      <PageHeader
        icon={<AlertCircle className="w-5 h-5" />}
        title="Report an Issue"
        description="Submit a report or track an existing one."
        actions={
          <Button onClick={() => window.location.href = "/corruption/report"} className="btn-press">
            <Shield className="w-4 h-4" /> Corruption Report
          </Button>
        }
      />

      <Card>
        <CardBody>
          <h2 className="text-sm font-bold text-text mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" /> Your Reports
          </h2>
          <div className="space-y-2">
            {reports.map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-control bg-surface-alt border border-border">
                <div>
                  <p className="font-bold text-text text-sm">{r.type}</p>
                  <p className="text-xs text-muted">{r.date}</p>
                </div>
                <span className={"text-xs font-bold " + (r.status === "Resolved" ? "text-success" : "text-warning")}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
