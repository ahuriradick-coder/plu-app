import { PageLayout } from "../components/PageLayout";
import { BarChart, TrendingUp } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

export default function AdminAnalytics() {
  const metrics = [
    { id: 1, title: "New Members (30d)",  value: "2,450",  trend: "+15%", color: "#008A05" },
    { id: 2, title: "Active Cadres",      value: "8,120",  trend: "+5%",  color: "#FFD400" },
    { id: 3, title: "Reports Resolved",   value: "142",    trend: "+22%", color: "#FFD400" },
    { id: 4, title: "Event Attendance",   value: "12,300", trend: "-2%",  color: "#FFD400" },
    { id: 5, title: "Endorsements",       value: "4,200",  trend: "+8%",  color: "#EF4444" },
    { id: 6, title: "Retention Rate",     value: "94%",    trend: "+1%",  color: "#FFD400" },
  ];

  return (
    <PageLayout
      title="National Analytics"
      icon={<BarChart className="w-5 h-5" />}
      color="#FFD400"
      data={metrics}
      renderCard={(item) => (
        <Card key={item.id} className="hover:border-accent transition-colors">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-control" style={{ backgroundColor: `${item.color}15` }}>
                <TrendingUp className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <Badge tone={item.trend.startsWith("+") ? "success" : "error"}>{item.trend}</Badge>
            </div>
            <p className="text-muted text-sm font-medium">{item.title}</p>
            <p className="text-3xl font-extrabold text-text mt-1">{item.value}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

