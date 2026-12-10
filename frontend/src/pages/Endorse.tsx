import { PageLayout } from "../components/PageLayout";
import { ThumbsUp } from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Endorse() {
  const leaders = [
    { id: 1, name: "Alice Ochieng", role: "Chairperson Candidate", endorsements: 1245 },
    { id: 2, name: "Bob Kamya", role: "Secretary Candidate", endorsements: 890 },
    { id: 3, name: "Carol Namono", role: "Treasurer Candidate", endorsements: 760 },
  ];

  return (
    <PageLayout
      title="Endorse Leaders"
      icon={<ThumbsUp className="w-5 h-5" />}
      color="#8B5CF6"
      data={leaders}
      renderCard={(item) => (
        <Card key={item.id} className="text-center hover:border-accent transition-colors">
          <CardBody>
            <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xl mb-4">
              {item.name.charAt(0)}
            </div>
            <h3 className="text-lg font-bold text-text">{item.name}</h3>
            <p className="text-accent text-sm font-bold mb-2">{item.role}</p>
            <p className="text-sm text-muted mb-4">{item.endorsements.toLocaleString()} Endorsements</p>
            <Button className="w-full">
              <ThumbsUp className="w-4 h-4" /> Endorse
            </Button>
          </CardBody>
        </Card>
      )}
    />
  );
}
