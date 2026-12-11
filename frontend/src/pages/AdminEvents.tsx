import { useState } from "react";
import { Calendar } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export default function AdminEvents() {
  const [search, setSearch] = useState("");
  const items = [
    { id: 1, title: "Kampala Rally",  location: "Central",  date: "Dec 15, 2026" },
    { id: 2, title: "Gulu Meeting",   location: "Northern", date: "Dec 18, 2026" },
    { id: 3, title: "Mbarara Drive",  location: "Western",  date: "Dec 20, 2026" },
  ];

  const filteredItems = items.filter((item: any) =>
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader title="Manage Events" description="Create and monitor events across regions." />
      <div className="space-y-4">
        <Input placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: any, i) => (
              <Card key={i} className="hover:border-accent transition-colors">
                <CardBody>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-control bg-warning/10">
                      <Calendar className="w-5 h-5 text-warning" />
                    </div>
                    <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  </div>
                  <p className="text-muted text-sm">{item.location} · {item.date}</p>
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

