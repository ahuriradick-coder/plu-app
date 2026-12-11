import { Home, Shield, Users, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Landing() {
  const navigate = useNavigate();
  const features = [
    { icon: Shield, title: "Verify Members",       desc: "Instantly verify any cadre or officer via PC/PO number.", path: "/verify" },
    { icon: Users,  title: "Officers Directory",   desc: "Browse the national, regional and district leadership.",  path: "/officers" },
    { icon: Award,  title: "Endorse Leaders",      desc: "Support the candidates who will shape the movement.",      path: "/endorse" },
  ];

  return (
    <div className="animate-page-in max-w-md mx-auto">
      <PageHeader icon={<Home className="w-5 h-5" />} title="Welcome to PLU Mobi" description="The digital home of the Patriotic League of Uganda." />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {features.map((f, i) => (
          <Card key={f.title} className={`animate-stagger-${i + 1} cursor-pointer group`} onClick={() => navigate(f.path)}>
            <CardBody>
              <div className="p-3 rounded-control bg-brand-yellow/20 text-black w-fit mb-4 group-hover:scale-105 transition-transform">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-text mb-2">{f.title}</h3>
              <p className="text-sm text-muted">{f.desc}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card><CardBody className="text-center py-8">
        <h2 className="text-xl font-extrabold text-text mb-2">Ready to join the movement?</h2>
        <p className="text-sm text-muted mb-4">Sign in to access your command center.</p>
        <Button onClick={() => navigate("/")}>Sign In</Button>
      </CardBody></Card>
    </div>
  );
}

