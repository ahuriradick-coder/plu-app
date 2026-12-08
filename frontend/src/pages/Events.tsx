import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Calendar, MapPin, Loader2 } from "lucide-react";

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/events").then(r => setEvents(r.data.events || r.data || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-10"><Loader2 className="animate-spin w-8 h-8 mx-auto text-ink-400" /></div>;

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-plu-yellow border-none"><h1 className="text-xl font-bold text-ink-900">Events & Activities</h1></div>
      {events.length === 0 ? <div className="text-center py-10 text-ink-500">No upcoming events.</div> : events.map((e: any) => (
        <div key={e.id} className="card p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-plu-red mb-2"><Calendar className="w-4 h-4" />{new Date(e.startAt).toLocaleDateString()}</div>
          <h3 className="font-bold text-ink-900 text-lg mb-1">{e.title}</h3>
          <p className="text-sm text-ink-500 line-clamp-2 mb-3">{e.description}</p>
          <p className="text-xs text-ink-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {e.location}</p>
        </div>
      ))}
    </div>
  );
}
