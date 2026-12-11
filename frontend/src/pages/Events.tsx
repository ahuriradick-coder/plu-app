import { useState } from "react";
import { Calendar, MapPin, Users, Search } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

const EVENTS = [
  { id: 1,  title: "National Cadre Registration Drive",       location: "Kololo Independence Grounds",  date: "Dec 15, 2026", time: "09:00", attendees: 4200 },
  { id: 2,  title: "Northern Regional Mobilisation Summit",   location: "Gulu Mayor's Garden",          date: "Dec 18, 2026", time: "10:00", attendees: 1250 },
  { id: 3,  title: "Youth Wing Convention",                   location: "Kampala Serena Conference",    date: "Dec 20, 2026", time: "14:00", attendees: 890  },
  { id: 4,  title: "Women's League Assembly",                 location: "Mbarara Municipal Hall",       date: "Dec 22, 2026", time: "11:00", attendees: 640  },
  { id: 5,  title: "Eastern Region Town Hall",                location: "Mbale Municipal Stadium",      date: "Dec 24, 2026", time: "15:00", attendees: 820  },
  { id: 6,  title: "Kampala Metropolitan Rally",              location: "Nakivubo Stadium",             date: "Jan 12, 2027", time: "14:00", attendees: 5600 },
  { id: 7,  title: "PLU Diaspora Connect",                    location: "Virtual (Zoom)",                date: "Jan 8, 2027",  time: "18:00", attendees: 1240 },
  { id: 8,  title: "Arua District Cadre Drive",               location: "Arua Hill Grounds",            date: "Jan 15, 2027", time: "09:00", attendees: 480  },
];

export default function Events() {
  const [search, setSearch] = useState("");
  const filtered = EVENTS.filter(e => e.title.toLowerCase().includes(search.toLowerCase()) || e.location.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader
        title="Events"
        description="National and regional events across the party."
        actions={<Input placeholder="Search events..." value={search} onChange={e => setSearch(e.target.value)} className="w-64 hidden sm:block" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, i) => (
          <Card key={item.id} className={`animate-stagger-${Math.min(i + 1, 6)} group`}>
            <CardBody>
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-control bg-warning/10"><Calendar className="w-6 h-6 text-warning" /></div>
                <Badge tone="warning">Upcoming</Badge>
              </div>
              <h3 className="text-lg font-bold text-text mb-2 group-hover:text-warning transition-colors">{item.title}</h3>
              <div className="space-y-1.5 text-sm">
                <p className="flex items-center gap-2 text-muted"><MapPin className="w-4 h-4" /> {item.location}</p>
                <p className="flex items-center gap-2 text-muted"><Calendar className="w-4 h-4" /> {item.date} · {item.time}</p>
                <p className="flex items-center gap-2 text-subtle"><Users className="w-4 h-4" /> <span className="font-bold text-text">{item.attendees.toLocaleString()}</span> registered</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card><CardBody><div className="text-center py-6">
          <Search className="w-10 h-10 text-subtle mx-auto mb-3" />
          <p className="font-bold text-text mb-1">No events found</p>
          <p className="text-sm text-muted">Try a different search term.</p>
        </div></CardBody></Card>
      )}
    </div>
  );
}


