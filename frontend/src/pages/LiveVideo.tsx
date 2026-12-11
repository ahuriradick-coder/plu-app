import { PageLayout } from "../components/PageLayout";
import { Video, Play } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function LiveVideo() {
  const streams = [
    { id: 1, title: "National Chairman Address", viewers: 1250, status: "Live" },
    { id: 2, title: "Western Region Town Hall", viewers: 340, status: "Upcoming", time: "Today, 6 PM" },
    { id: 3, title: "Youth Wing Q&A", viewers: 0, status: "Recorded", time: "Yesterday" },
  ];

  return (
    <PageLayout
      title="Live Video"
      icon={<Video className="w-5 h-5" />}
      color="#EF4444"
      data={streams}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-error transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className={"p-3 rounded-control " + (item.status === "Live" ? "bg-error/10" : "bg-surface-alt")}>
                <Video className={"w-6 h-6 " + (item.status === "Live" ? "text-error" : "text-subtle")} />
              </div>
              {item.status === "Live" && (
                <span className="flex items-center gap-2 px-2 py-1 rounded text-xs font-bold bg-error text-white animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-white"></span> LIVE
                </span>
              )}
              {item.status === "Upcoming" && <Badge tone="warning">{item.status}</Badge>}
            </div>
            <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{item.status === "Live" ? `${item.viewers} viewers` : item.time}</span>
              <button className="p-2 bg-error text-white rounded-full hover:opacity-90 transition-colors">
                <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          </CardBody>
        </Card>
      )}
    />
  );
}

