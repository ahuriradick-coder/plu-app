import { PageLayout } from "../components/PageLayout";
import { FileText, ArrowRight } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function Docs() {
  const docs = [
    { id: 1, title: "Getting Started",      desc: "How to register and verify your PLU account." },
    { id: 2, title: "Reporting Corruption", desc: "Step-by-step guide to submitting a secure report." },
    { id: 3, title: "Admin Guide",          desc: "Managing members, events, and approvals." },
  ];

  return (
    <PageLayout
      title="Documentation"
      icon={<FileText className="w-5 h-5" />}
      color="#FFD400"
      data={docs}
      renderCard={(item) => (
        <Card key={item.id} className="cursor-pointer hover:border-info transition-colors group">
          <CardBody>
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-control bg-info/10">
                <FileText className="w-6 h-6 text-info" />
              </div>
              <ArrowRight className="w-5 h-5 text-subtle group-hover:text-info transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-text mb-1">{item.title}</h3>
            <p className="text-muted text-sm">{item.desc}</p>
          </CardBody>
        </Card>
      )}
    />
  );
}

