import { PageLayout } from "../components/PageLayout";
import { Camera } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function SewaSelfie() {
  const uploads = [
    { id: 1, title: "Community Cleanup",      date: "Dec 8, 2026", status: "Approved", points: "+50 pts" },
    { id: 2, title: "Voter Education Drive",  date: "Dec 5, 2026", status: "Pending",  points: "+50 pts" },
    { id: 3, title: "Blood Donation Drive",   date: "Dec 2, 2026", status: "Approved", points: "+50 pts" },
  ];

  return (
    <PageLayout
      title="Sewa Selfie Verification"
      icon={<Camera className="w-5 h-5" />}
      color="#FFD400"
      data={uploads}
      onAddNew={() => alert("Upload Photo")}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-warning transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-control bg-warning/10">
                <Camera className="w-6 h-6 text-warning" />
              </div>
              <Badge tone={item.status === "Approved" ? "success" : "warning"}>{item.status}</Badge>
            </div>
            <h3 className="text-lg font-bold text-text">{item.title}</h3>
            <p className="text-sm text-muted mb-1">{item.date}</p>
            <p className="text-sm font-bold text-success">{item.points}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

