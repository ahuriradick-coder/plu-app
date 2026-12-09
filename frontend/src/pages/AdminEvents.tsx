import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, Plus, Pencil, Trash2, X } from "lucide-react";

interface EventRow {
  id: string;
  title: string;
  description: string;
  location: string;
  startAt: string;
  endAt?: string;
  _count?: { rsvps: number };
}

const EMPTY = { title: "", description: "", location: "", startAt: "", endAt: "" };

export default function AdminEvents() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<EventRow | null>(null);
  const [form, setForm] = useState<any>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(api("/events/all"), { headers: { Authorization: "Bearer " + token } });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setEvents(data.events || []);
    } catch {
      setError("Could not load events");
    } finally {
      setLoading(false);
    }
  }

  function openAdd() {
    setEditing(null);
    setForm(EMPTY);
    setModalOpen(true);
  }

  function openEdit(ev: EventRow) {
    setEditing(ev);
    setForm({
      title: ev.title,
      description: ev.description,
      location: ev.location,
      startAt: ev.startAt ? new Date(ev.startAt).toISOString().slice(0, 16) : "",
      endAt: ev.endAt ? new Date(ev.endAt).toISOString().slice(0, 16) : "",
    });
    setModalOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const headers = { Authorization: "Bearer " + token, "Content-Type": "application/json" };
      const url = editing ? api("/events/" + editing.id) : api("/events");
      const method = editing ? "PUT" : "POST";
      const r = await fetch(url, { method, headers, body: JSON.stringify(form) });
      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        throw new Error(err.error || "Save failed");
      }
      notify.success(editing ? "Event updated" : "Event created");
      setModalOpen(false);
      load();
    } catch (err: any) {
      notify.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(ev: EventRow) {
    if (!confirm("Delete \"" + ev.title + "\"? This also deletes all RSVPs.")) return;
    try {
      const r = await fetch(api("/events/" + ev.id), { method: "DELETE", headers: { Authorization: "Bearer " + token } });
      if (!r.ok) throw new Error();
      notify.success("Event deleted");
      load();
    } catch {
      notify.error("Delete failed");
    }
  }

  function fmt(iso: string) {
    if (!iso) return "";
    return new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <div className="bg-ink-900 h-16 flex items-center px-4">
        <button onClick={() => navigate("/admin")} className="flex items-center gap-2 text-white">
          <ArrowLeft className="w-5 h-5" /> Back to Admin
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl font-black text-ink-900">Manage Events</h1>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            <Plus className="w-4 h-4" /> Create Event
          </button>
        </div>

        {loading && <div className="text-center py-8 text-ink-500">Loading...</div>}
        {error && <div className="bg-rose-50 text-rose-700 p-4 rounded-xl">{error}</div>}

        {!loading && !error && (
          <div className="bg-white rounded-2xl shadow-lg border border-ink-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-ink-50 text-ink-700">
                <tr>
                  <th className="text-left p-3 font-bold">Title</th>
                  <th className="text-left p-3 font-bold">Location</th>
                  <th className="text-left p-3 font-bold">Starts</th>
                  <th className="text-left p-3 font-bold">RSVPs</th>
                  <th className="text-right p-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(ev => (
                  <tr key={ev.id} className="border-t border-ink-100 hover:bg-ink-50/50">
                    <td className="p-3 font-bold">{ev.title}</td>
                    <td className="p-3 text-ink-600">{ev.location}</td>
                    <td className="p-3 text-ink-600 text-xs">{fmt(ev.startAt)}</td>
                    <td className="p-3 text-ink-600">{ev._count?.rsvps ?? 0}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => openEdit(ev)} className="p-1.5 text-ink-600 hover:bg-ink-100 rounded-lg" title="Edit">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => remove(ev)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {events.length === 0 && (
                  <tr><td colSpan={5} className="p-6 text-center text-ink-400">No events yet. Click "Create Event" to add one.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setModalOpen(false)}>
          <form onSubmit={save} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{editing ? "Edit Event" : "Create Event"}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1"><X className="w-5 h-5" /></button>
            </div>

            <label className="block">
              <span className="text-xs font-bold text-ink-600">Title *</span>
              <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Description *</span>
              <textarea className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Location *</span>
              <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required />
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Start At *</span>
                <input type="datetime-local" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.startAt} onChange={e => setForm({ ...form, startAt: e.target.value })} required />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">End At (optional)</span>
                <input type="datetime-local" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.endAt} onChange={e => setForm({ ...form, endAt: e.target.value })} />
              </label>
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-ink-200 rounded-xl text-sm font-bold" disabled={saving}>Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold disabled:opacity-50">
                {saving ? "Saving..." : (editing ? "Save Changes" : "Create Event")}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}