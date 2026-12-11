import { PageLayout } from "../components/PageLayout";
import { Activity, Users, ShieldCheck, MapPin } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function PublicStats() {
  const stats = [
    { id: 1, label: "Total Registered Members",       value: "124,592", icon: "Users",       color: "#FFD400" },
    { id: 2, label: "Active Regions",                 value: "42 / 45", icon: "MapPin",      color: "#FFD400" },
    { id: 3, label: "Verified Cadres",                value: "98,201",  icon: "ShieldCheck", color: "#008A05" },
    { id: 4, label: "Corruption Reports Resolved",    value: "1,240",   icon: "Activity",    color: "#EF4444" },
  ];

  const getIcon = (name: string, color: string) => {
    const props = { className: "w-6 h-6", style: { color } };
    if (name === "Users")       return <Users {...props} />;
    if (name === "MapPin")      return <MapPin {...props} />;
    if (name === "ShieldCheck") return <ShieldCheck {...props} />;
    return <Activity {...props} />;
  };

  return (
    <PageLayout
      title="Public Statistics"
      icon={<Activity className="w-5 h-5" />}
      color="#FFD400"
      data={stats}
      renderCard={(item) => (
        <Card key={item.id} className="text-center hover:border-accent transition-colors">
          <CardBody>
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full" style={{ backgroundColor: `${item.color}15` }}>
                {getIcon(item.icon, item.color)}
              </div>
            </div>
            <p className="text-4xl font-extrabold text-text">{item.value}</p>
            <p className="text-muted text-sm font-medium mt-1">{item.label}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

