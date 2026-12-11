import { useState } from "react";
import { BarChart } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export default function PolicyVoting() {
  const [search, setSearch] = useState("");
  const items = [
    { id: 1, title: "General Information",    desc: "This section contains standard PLU data." },
    { id: 2, title: "Operational Guidelines", desc: "Follow these steps to complete the action." },
    { id: 3, title: "Compliance Note",        desc: "Ensure all fields are filled correctly." },
  ];

  const filteredItems = items.filter((item: any) =>
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader title="Policy Voting" description="Vote on policy proposals from members." />
      <div className="space-y-4">
        <Input placeholder="Search records..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: any, i) => (
              <Card key={i} className="hover:border-info transition-colors">
                <CardBody>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-control bg-info/10"><BarChart className="w-5 h-5 text-info" /></div>
                    <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  </div>
                  <p className="text-muted text-sm">{item.desc}</p>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-6 text-muted">No records found matching your search.</div>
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

