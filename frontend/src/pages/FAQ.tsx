import { PageLayout } from "../components/PageLayout";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Card } from "../components/ui/Card";

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);
  const faqs = [
    { id: 1, q: "How do I get my PC number?",  a: "Your PC number is generated automatically upon registration and verification." },
    { id: 2, q: "Is my data safe?",            a: "Yes. We use strict encryption and comply with the Uganda DPPA 2019 data protection act." },
    { id: 3, q: "Can I report anonymously?",   a: "Yes, our corruption reporting tool allows fully anonymous submissions." },
  ];

  return (
    <PageLayout
      title="FAQ"
      icon={<HelpCircle className="w-5 h-5" />}
      color="#FFD400"
      data={faqs}
      renderCard={(item) => (
        <Card key={item.id} className="overflow-hidden hover:border-accent transition-colors">
          <button
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
            className="w-full flex items-center justify-between p-6 text-left"
            aria-expanded={openId === item.id}
          >
            <span className="font-bold text-text pr-4">{item.q}</span>
            <ChevronDown className={`w-5 h-5 text-subtle transition-transform shrink-0 ${openId === item.id ? "rotate-180" : ""}`} />
          </button>
          {openId === item.id && (
            <div className="px-6 pb-6 text-muted text-sm border-t border-border pt-4">
              {item.a}
            </div>
          )}
        </Card>
      )}
    />
  );
}

