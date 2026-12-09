import { useEffect, useState } from "react";
import { api } from "../lib/apiBase";
import { notify } from "../lib/notify";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  startAt: string;
  endAt?: string;
  _count?: { rsvps: number };
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rsvpEvent, setRsvpEvent] = useState<Event | null>(null);
  const [rsvpForm, setRsvpForm] = useState({ name: "", phone: "" });
  const [rsvpSaving, setRsvpSaving] = useState(false);

  useEffect(() => {
    fetch(api("/events"))
      .then(r => r.ok ? r.json() : Promise.reject("fetch failed"))
      .then((data: any) => setEvents(data.events || []))
      .catch(() => setError("Could not load events"))
      .finally(() => setLoading(false));
  }, []);

  async function submitRsvp(e: React.FormEvent) {
    e.preventDefault();
    if (!rsvpEvent) return;
    setRsvpSaving(true);
    try {
      const r = await fetch(api("/events/" + rsvpEvent.id + "/rsvp"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rsvpForm),
      });
      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        throw new Error(err.error || "RSVP failed");
      }
      notify.success("RSVP confirmed for " + rsvpEvent.title);
      setRsvpEvent(null);
      setRsvpForm({ name: "", phone: "" });
      const refreshed = await fetch(api("/events")).then(x => x.json());
      setEvents(refreshed.events || []);
    } catch (err: any) {
      notify.error(err.message || "RSVP failed");
    } finally {
      setRsvpSaving(false);
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }
  function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <h1 className="text-xl font-bold">Upcoming Events</h1>
        <p className="text-sm text-ink-500 mt-1">
          {events.length > 0 ? events.length + " scheduled events" : "Check back soon for upcoming events"}
        </p>
      </div>

      {loading && <div className="card p-8 text-center text-ink-400">Loading events...</div>}
      {error && <div className="card p-8 text-center text-rose-600">{error}</div>}
      {!loading && !error && events.length === 0 && (
        <div className="card p-8 text-center text-ink-400">
          <Calendar className="w-10 h-10 mx-auto mb-2 text-ink-300" />
          No upcoming events scheduled
        </div>
      )}

      {!loading && !error && events.length > 0 && (
        <div className="space-y-3">
          {events.map(ev => (
            <div key={ev.id} className="card p-4 space-y-2">
              <h2 className="font-bold text-ink-900 text-lg">{ev.title}</h2>
              <p className="text-sm text-ink-600">{ev.description}</p>
              <div className="flex flex-wrap gap-3 text-xs text-ink-500">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(ev.startAt)}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{formatTime(ev.startAt)}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{ev.location}</span>
                {ev._count && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{ev._count.rsvps} attending</span>}
              </div>
              <button onClick={() => setRsvpEvent(ev)} className="mt-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold text-sm rounded-lg hover:bg-yellow-300 transition">
                RSVP
              </button>
            </div>
          ))}
        </div>
      )}

      {rsvpEvent && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setRsvpEvent(null)}>
          <form onSubmit={submitRsvp} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-5 space-y-3">
            <h2 className="text-lg font-bold">RSVP: {rsvpEvent.title}</h2>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Your Name</span>
              <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={rsvpForm.name} onChange={e => setRsvpForm({ ...rsvpForm, name: e.target.value })} required />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Phone Number</span>
              <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={rsvpForm.phone} onChange={e => setRsvpForm({ ...rsvpForm, phone: e.target.value })} required placeholder="+256..." />
            </label>
            <div className="flex gap-2 justify-end pt-1">
              <button type="button" onClick={() => setRsvpEvent(null)} className="px-4 py-2 border border-ink-200 rounded-xl text-sm font-bold" disabled={rsvpSaving}>Cancel</button>
              <button type="submit" disabled={rsvpSaving} className="px-4 py-2 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold disabled:opacity-50">
                {rsvpSaving ? "Saving..." : "Confirm RSVP"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}