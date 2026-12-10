import { PageLayout } from "../components/PageLayout";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function Events() {
  const events = [
    { id: 1, title: "Kampala National Rally", location: "Kololo Grounds", date: "Dec 15, 2026", time: "10:00 AM" },
    { id: 2, title: "Gulu Regional Meeting",  location: "Gulu City Hall", date: "Dec 18, 2026", time: "2:00 PM" },
    { id: 3, title: "Mbarara Cadre Drive",    location: "Mbarara Town",   date: "Dec 20, 2026", time: "9:00 AM" },
  ];

  return (
    <PageLayout
      title="Events"
      icon={<Calendar className="w-5 h-5" />}
      color="#F59E0B"
      data={events}
      onAddNew={() => alert("Create Event")}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-accent transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-control bg-warning/10">
                <Calendar className="w-6 h-6 text-warning" />
              </div>
              <span className="text-xs font-bold bg-surface-alt text-muted px-2 py-1 rounded">{item.date}</span>
            </div>
            <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
            <div className="flex items-center gap-2 text-sm text-muted mb-1">
              <MapPin className="w-4 h-4" /> {item.location}
            </div>
            <p className="text-sm text-subtle">{item.time}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}
