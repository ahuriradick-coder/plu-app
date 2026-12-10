import { useState } from "react";
import { Award } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

export default function Nominations() {
  const [search, setSearch] = useState("");
  const items = [
    { id: 1, name: "John Doe",     role: "Chairman",  status: "Active" },
    { id: 2, name: "Jane Smith",   role: "Secretary", status: "Active" },
    { id: 3, name: "Mike Johnson", role: "Treasurer", status: "Pending" },
  ];

  const filteredItems = items.filter((item: any) =>
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader title="Nominations" description="Candidate nominations for upcoming elections." />
      <div className="space-y-4">
        <Input placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: any, i) => (
              <Card key={i} className="hover:border-accent transition-colors">
                <CardBody>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-control bg-warning/10"><Award className="w-5 h-5 text-warning" /></div>
                      <div>
                        <h3 className="text-lg font-bold text-text">{item.name}</h3>
                        <p className="text-muted text-sm">{item.role}</p>
                      </div>
                    </div>
                    <Badge tone={item.status === "Active" ? "success" : "warning"}>{item.status}</Badge>
                  </div>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-muted">No records found matching your search.</div>
          )}
        </div>
        <Card><CardBody>
          <h2 className="text-lg font-bold text-text mb-2">System Status</h2>
          <p className="text-muted">All systems operational. Last sync: Just now.</p>
        </CardBody></Card>
      </div>
    </>
  );
}
