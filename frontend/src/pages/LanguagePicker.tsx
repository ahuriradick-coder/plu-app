import { Globe, Check } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";

export default function LanguagePicker() {
  const [selected, setSelected] = useState("en");
  const languages = [
    { code: "en", name: "English",     native: "English" },
    { code: "sw", name: "Swahili",     native: "Kiswahili" },
    { code: "lg", name: "Luganda",     native: "Luganda" },
    { code: "fr", name: "French",      native: "Français" },
  ];

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader
        icon={<Globe className="w-5 h-5" />}
        title="Language"
        description="Choose your preferred language."
      />

      <Card>
        <CardBody className="space-y-1">
          {languages.map(l => (
            <button
              key={l.code}
              onClick={() => setSelected(l.code)}
              className={"w-full flex items-center justify-between p-4 rounded-control transition-colors " + (
                selected === l.code
                  ? "bg-accent/10 border border-accent/30"
                  : "hover:bg-surface-alt border border-transparent"
              )}
            >
              <div className="text-left">
                <p className="font-bold text-text">{l.name}</p>
                <p className="text-xs text-muted">{l.native}</p>
              </div>
              {selected === l.code && <Check className="w-5 h-5 text-accent" />}
            </button>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}

