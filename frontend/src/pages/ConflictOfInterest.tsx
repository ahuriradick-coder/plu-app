import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

export default function ConflictOfInterest() {
  const [search, setSearch] = useState("");
  const reports = [
    { id: 1, name: "John Doe",   role: "Chairman",  status: "Disclosed" },
    { id: 2, name: "Jane Smith", role: "Secretary", status: "Pending" },
  ];
  const filtered = reports.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <PageHeader title="Conflict of Interest" description="Declared conflicts by officers and members." />
      <div className="space-y-4 max-w-4xl mx-auto">
        <Input placeholder="Search reports..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="space-y-3">
          {filtered.map(r => (
            <Card key={r.id} className="hover:border-error transition-colors">
              <CardBody>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-control bg-error/10"><AlertTriangle className="w-5 h-5 text-error" /></div>
                    <div>
                      <h3 className="text-lg font-bold text-text">{r.name}</h3>
                      <p className="text-muted text-sm">{r.role}</p>
                    </div>
                  </div>
                  <Badge tone={r.status === "Disclosed" ? "success" : "error"}>{r.status}</Badge>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
