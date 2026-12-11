import { PageLayout } from "../components/PageLayout";
import { Image, Calendar } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";

export default function PressGallery() {
  const galleries = [
    { id: 1, title: "National Delegates Conference",       date: "Nov 20, 2026", photos: 45 },
    { id: 2, title: "Kampala Youth Rally",                 date: "Nov 10, 2026", photos: 32 },
    { id: 3, title: "Launch of PLU Digital Membership",    date: "Oct 25, 2026", photos: 18 },
  ];

  return (
    <PageLayout
      title="Press Gallery"
      icon={<Image className="w-5 h-5" />}
      color="#FFD400"
      data={galleries}
      renderCard={(item) => (
        <Card key={item.id} className="cursor-pointer hover:border-info transition-colors group">
          <CardBody>
            <div className="w-full h-32 bg-surface-alt rounded-control mb-4 flex items-center justify-center">
              <Image className="w-10 h-10 text-info opacity-50 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
            <div className="flex justify-between items-center text-sm text-muted">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {item.date}</span>
              <span className="text-info font-bold">{item.photos} Photos</span>
            </div>
          </CardBody>
        </Card>
      )}
    />
  );
}


