import { PageLayout } from "../components/PageLayout";
import { Key, Smartphone } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function Passkey() {
  const passkeys = [
    { id: 1, device: "iPhone 15 Pro",       created: "Oct 12, 2026", lastUsed: "Today",       status: "Active" },
    { id: 2, device: "Windows Desktop",     created: "Sep 5, 2026",  lastUsed: "3 days ago",  status: "Active" },
    { id: 3, device: "Samsung Galaxy S24",  created: "Aug 1, 2026",  lastUsed: "2 weeks ago", status: "Revoked" },
  ];

  return (
    <PageLayout
      title="Security & Passkeys"
      icon={<Key className="w-5 h-5" />}
      color="#008A05"
      data={passkeys}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-success transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <Smartphone className="w-8 h-8 text-success" />
              <Badge tone={item.status === "Active" ? "success" : "neutral"}>{item.status}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text mb-1">{item.device}</h3>
            <p className="text-xs text-subtle">Created: {item.created}</p>
            <p className="text-xs text-subtle">Last used: {item.lastUsed}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

