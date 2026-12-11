import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export default function Social() {
  const [search, setSearch] = useState("");
  const items = [
    { id: 1, user: "PLU Official", text: "Welcome to the new platform!",                     time: "2h" },
    { id: 2, user: "Admin",        text: "System maintenance scheduled for tonight.",        time: "4h" },
    { id: 3, user: "John Doe",     text: "Just registered for the elections.",               time: "6h" },
  ];

  const filteredItems = items.filter((item: any) =>
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader title="Social Feed" description="Community feed for PLU members." />
      <div className="space-y-4">
        <Input placeholder="Search feed..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: any, i) => (
              <Card key={i} className="border-l-4 border-l-info">
                <CardBody>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-text flex items-center gap-2">
                      <MessageCircle className="w-4 h-4 text-info" /> {item.user}
                    </span>
                    <span className="text-subtle text-xs">{item.time}</span>
                  </div>
                  <p className="text-muted">{item.text}</p>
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

