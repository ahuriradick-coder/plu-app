import { BookOpen, Play, CheckCircle2, Clock } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Training() {
  const modules = [
    { id: 1, title: "Introduction to PLU",         duration: "15 min", progress: 100, status: "Completed" },
    { id: 2, title: "Member Verification Process", duration: "20 min", progress: 60,  status: "In Progress" },
    { id: 3, title: "Reporting Corruption Safely", duration: "25 min", progress: 0,   status: "Not Started" },
    { id: 4, title: "Leadership Essentials",       duration: "30 min", progress: 0,   status: "Not Started" },
  ];

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader
        icon={<BookOpen className="w-5 h-5" />}
        title="Training"
        description="Learn the essentials of PLU membership and leadership."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <Card className="card-lift animate-stagger-1"><CardBody>
          <p className="text-xs uppercase font-bold text-subtle mb-1">Total Modules</p>
          <p className="text-3xl font-extrabold text-text tabular-nums">{modules.length}</p>
        </CardBody></Card>
        <Card className="card-lift animate-stagger-2"><CardBody>
          <p className="text-xs uppercase font-bold text-subtle mb-1">Completed</p>
          <p className="text-3xl font-extrabold text-success tabular-nums">
            {modules.filter(m => m.status === "Completed").length}
          </p>
        </CardBody></Card>
        <Card className="card-lift animate-stagger-3"><CardBody>
          <p className="text-xs uppercase font-bold text-subtle mb-1">In Progress</p>
          <p className="text-3xl font-extrabold text-warning tabular-nums">
            {modules.filter(m => m.status === "In Progress").length}
          </p>
        </CardBody></Card>
      </div>

      <div className="space-y-3">
        {modules.map(m => (
          <Card key={m.id} className="card-lift">
            <CardBody>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className={"p-2.5 rounded-control shrink-0 " + (
                    m.status === "Completed" ? "bg-success/10 text-success" :
                    m.status === "In Progress" ? "bg-warning/10 text-warning" :
                    "bg-surface-alt text-subtle"
                  )}>
                    {m.status === "Completed" ? <CheckCircle2 className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-text">{m.title}</h3>
                    <p className="text-xs text-muted flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3" /> {m.duration}
                    </p>
                  </div>
                </div>
                <Badge tone={
                  m.status === "Completed" ? "success" :
                  m.status === "In Progress" ? "warning" : "neutral"
                }>
                  {m.status}
                </Badge>
              </div>
              <div className="h-1.5 bg-surface-alt rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${m.progress}%` }}
                />
              </div>
              <Button size="sm" variant={m.status === "Completed" ? "secondary" : "primary"} className="btn-press">
                {m.status === "Completed" ? "Review" : m.status === "In Progress" ? "Continue" : "Start"}
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}



