import { useState } from "react";
import { UserCircle } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

export default function PublicBios() {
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
        title="Public Bios"
        description="Leadership and public profiles."
      />

      <div className="space-y-4">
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
                  <div className="flex items-center gap-3 mb-3">
                    <UserCircle className="w-8 h-8 text-accent" />
                    <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  </div>
                  <p className="text-muted text-sm">{item.desc}</p>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-6 text-muted">
              No records found matching your search.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

