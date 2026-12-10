import { PageLayout } from "../components/PageLayout";
import { Bell } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function Notifications() {
  const notifications = [
    { id: 1, title: "Welcome to PLU Mobi",   message: "Your account has been successfully verified.", time: "2m ago", read: false },
    { id: 2, title: "New Event Near You",    message: "Kampala National Rally is happening this weekend.", time: "1h ago", read: false },
    { id: 3, title: "Membership Confirmed",  message: "Your digital membership card is ready to download.", time: "1d ago", read: true },
  ];

  return (
    <PageLayout
      title="Notifications"
      icon={<Bell className="w-5 h-5" />}
      color="#3B82F6"
      data={notifications}
      renderCard={(item) => (
        <Card key={item.id} className={item.read ? "" : "border-info/50"}>
          <CardBody>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <div className={"p-2 rounded-full " + (item.read ? "bg-surface-alt text-subtle" : "bg-info/10 text-info")}>
                  <Bell className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-text">{item.title}</h3>
              </div>
              <span className="text-xs text-subtle">{item.time}</span>
            </div>
            <p className="text-sm text-muted mt-2 pl-11">{item.message}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}
