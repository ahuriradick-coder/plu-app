import { useState } from "react";
import { Bell, CheckCircle2, AlertCircle, Megaphone, Search } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

const NOTIFICATIONS = [
  { id: 1,  title: "Welcome to PLU Mobi",                message: "Your account has been successfully verified.",                          time: "2m ago",   read: false, type: "success" },
  { id: 2,  title: "National Membership Drive Phase 2",  message: "All Regional Coordinators must submit weekly registration numbers.", time: "1h ago",   read: false, type: "info"    },
  { id: 3,  title: "New Event: Kampala National Rally",  message: "Kololo Independence Grounds — Dec 15, 2026.",                          time: "3h ago",   read: false, type: "info"    },
  { id: 4,  title: "Security Alert",                     message: "New task force deployed to Eastern region for election integrity.",    time: "5h ago",   read: false, type: "warning" },
  { id: 5,  title: "Membership Card Ready",              message: "Your digital card is ready to download.",                              time: "1d ago",   read: true,  type: "success" },
  { id: 6,  title: "Corruption Report Update",           message: "PLU-COR-A3B7-K9M2 status changed to Investigating.",                     time: "1d ago",   read: true,  type: "info"    },
  { id: 7,  title: "You earned 50 points",               message: "Community Cleanup — Sewa Selfie approved.",                            time: "2d ago",   read: true,  type: "success" },
  { id: 8,  title: "New Officer Appointed",              message: "Okot Michael appointed Northern Region Coordinator.",                   time: "3d ago",   read: true,  type: "info"    },
];

export default function Notifications() {
  const [search, setSearch] = useState("");
  const filtered = NOTIFICATIONS.filter(n => n.title.toLowerCase().includes(search.toLowerCase()) || n.message.toLowerCase().includes(search.toLowerCase()));

  const getIcon = (t: string) => t === "success" ? CheckCircle2 : t === "warning" ? AlertCircle : Megaphone;
  const getTone = (t: string) => t === "success" ? "success" : t === "warning" ? "warning" : "info";
  const getIconBg = (t: string, read: boolean) => read ? "bg-surface-alt text-subtle" : (t === "success" ? "bg-success/10 text-success" : t === "warning" ? "bg-warning/10 text-warning" : "bg-info/10 text-info");

  return (
    <div className="animate-page-in max-w-md mx-auto">
      <PageHeader
        title="Notifications"
        description={`${NOTIFICATIONS.filter(n => !n.read).length} unread notifications`}
        actions={<Input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-64 hidden sm:block" />}
      />

      <div className="space-y-2">
        {filtered.map((item, i) => {
          const Icon = getIcon(item.type);
          return (
            <Card key={item.id} className={`animate-stagger-${Math.min(i + 1, 6)} ${item.read ? "" : "border-info/40"}`}>
              <CardBody>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${getIconBg(item.type, item.read)}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-bold text-text">{item.title}</h3>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-xs text-subtle">{item.time}</span>
                    {!item.read && <Badge tone="info">New</Badge>}
                  </div>
                </div>
                <p className="text-sm text-muted pl-11">{item.message}</p>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}


