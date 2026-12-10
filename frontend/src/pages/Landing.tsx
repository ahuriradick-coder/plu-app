import { useState } from "react";
import { Home } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function Landing() {
  const [search, setSearch] = useState("");
  const items = [
    { id: 1, title: "General Information",       desc: "This section contains standard PLU data." },
    { id: 2, title: "Operational Guidelines",    desc: "Follow these steps to complete the action." },
    { id: 3, title: "Compliance Note",           desc: "Ensure all fields are filled correctly." },
  ];

  const filteredItems = items.filter((item: any) =>
    (item.name || item.label || item.title || item.user || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHeader
        title="Welcome"
        description="Public information and guidance."
        actions={
          <>
            <Button variant="secondary" size="sm">
              <Home className="w-4 h-4" /> Home
            </Button>
          </>
        }
      />

      <div className="space-y-6">
        <Input
          placeholder="Search records..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: any, i) => (
              <Card key={i} className="hover:border-accent transition-colors">
                <CardBody>
                  <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  <p className="text-muted text-sm mt-1">{item.desc}</p>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-muted">
              No records found matching your search.
            </div>
          )}
        </div>

        <Card>
          <CardBody>
            <h2 className="text-lg font-bold text-text mb-2">System Status</h2>
            <p className="text-muted">All systems operational. Last sync: Just now.</p>
          </CardBody>
        </Card>
      </div>
    </>
  );
}
