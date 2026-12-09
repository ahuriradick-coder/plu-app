import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, Plus, Trash2, X } from "lucide-react";

interface Alert {
  id: string;
  title: string;
  body: string;
  severity: string;
  category: string;
  targetLevel: string;
  targetRegion?: string;
  targetDistrict?: string;
  createdAt: string;
}

const EMPTY = {
  title: "", body: "", severity: "info", category: "announcement",
  targetLevel: "all", targetRegion: "", targetDistrict: "",
};

const SEVERITIES = ["info", "warning", "urgent", "critical"];
const CATEGORIES = ["announcement", "event", "security", "membership", "admin"];
const TARGET_LEVELS = ["all", "region", "district"];

export default function AdminAlerts() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<any>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(function() { load(); }, []);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(api("/notifications/admin/all"), {
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setAlerts(data.alerts || []);
    } catch {
      setError("Could not load alerts");
    } finally {
      setLoading(false);
    }
  }

  function openAdd() {
    setForm(EMPTY);
    setModalOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const r = await fetch(api("/notifications/admin/broadcast"), {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const err = await r.json().catch(function() { return {}; });
        throw new Error(err.error || "Failed");
      }
      const result = await r.json();
      notify.success("Alert sent to " + (result.fanout || 0) + " member" + (result.fanout === 1 ? "" : "s"));
      setModalOpen(false);
      load();
    } catch (err: any) {
      notify.error(err.message || "Failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(a: Alert) {
    if (!confirm("Delete alert \"" + a.title + "\"?")) return;
    try {
      const r = await fetch(api("/notifications/admin/" + a.id), { method: "DELETE", headers: { Authorization: "Bearer " + token } });
      if (!r.ok) throw new Error();
      notify.success("Alert deleted");
      load();
    } catch {
      notify.error("Delete failed");
    }
  }

  function fmtDate(iso: string) {
    return new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <div className="bg-ink-900 h-16 flex items-center px-4">
        <button onClick={function() { navigate("/admin"); }} className="flex items-center gap-2 text-white">
          <ArrowLeft className="w-5 h-5" /> Back to Admin
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl font-black text-ink-900">Manage Alerts</h1>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            <Plus className="w-4 h-4" /> Broadcast Alert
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
                  <th className="text-left p-3 font-bold">Severity</th>
                  <th className="text-left p-3 font-bold">Category</th>
                  <th className="text-left p-3 font-bold">Target</th>
                  <th className="text-left p-3 font-bold">Sent</th>
                  <th className="text-right p-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map(function(a) {
                  return (
                    <tr key={a.id} className="border-t border-ink-100 hover:bg-ink-50/50">
                      <td className="p-3 font-bold">{a.title}</td>
                      <td className="p-3">
                        <span className={"px-2 py-0.5 rounded-full text-xs font-bold " + (a.severity === "critical" ? "bg-rose-100 text-rose-700" : a.severity === "urgent" ? "bg-orange-100 text-orange-700" : a.severity === "warning" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700")}>
                          {a.severity}
                        </span>
                      </td>
                      <td className="p-3 text-ink-600">{a.category}</td>
                      <td className="p-3 text-ink-600">{a.targetLevel === "all" ? "All members" : a.targetLevel === "region" ? a.targetRegion : a.targetDistrict}</td>
                      <td className="p-3 text-xs text-ink-500">{fmtDate(a.createdAt)}</td>
                      <td className="p-3 text-right">
                        <button onClick={function() { remove(a); }} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {alerts.length === 0 && (
                  <tr><td colSpan={6} className="p-6 text-center text-ink-400">No alerts yet. Click "Broadcast Alert" to send one.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" onClick={function() { setModalOpen(false); }}>
          <form onSubmit={save} onClick={function(e) { e.stopPropagation(); }} className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Broadcast Alert</h2>
              <button type="button" onClick={function() { setModalOpen(false); }} className="p-1"><X className="w-5 h-5" /></button>
            </div>

            <label className="block">
              <span className="text-xs font-bold text-ink-600">Title *</span>
              <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.title} onChange={function(e) { setForm({ ...form, title: e.target.value }); }} required />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Body *</span>
              <textarea className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" rows={4} value={form.body} onChange={function(e) { setForm({ ...form, body: e.target.value }); }} required />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Severity</span>
                <select className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.severity} onChange={function(e) { setForm({ ...form, severity: e.target.value }); }}>
                  {SEVERITIES.map(function(s) { return <option key={s} value={s}>{s}</option>; })}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Category</span>
                <select className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.category} onChange={function(e) { setForm({ ...form, category: e.target.value }); }}>
                  {CATEGORIES.map(function(c) { return <option key={c} value={c}>{c}</option>; })}
                </select>
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-bold text-ink-600">Target Audience</span>
              <select className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.targetLevel} onChange={function(e) { setForm({ ...form, targetLevel: e.target.value }); }}>
                {TARGET_LEVELS.map(function(t) { return <option key={t} value={t}>{t === "all" ? "All members" : "By " + t}</option>; })}
              </select>
            </label>
            {form.targetLevel === "region" && (
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Region</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.targetRegion} onChange={function(e) { setForm({ ...form, targetRegion: e.target.value }); }} placeholder="Central" />
              </label>
            )}
            {form.targetLevel === "district" && (
              <label className="block">
                <span className="text-xs font-bold text-ink-600">District</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.targetDistrict} onChange={function(e) { setForm({ ...form, targetDistrict: e.target.value }); }} placeholder="Kampala" />
              </label>
            )}
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={function() { setModalOpen(false); }} className="px-4 py-2 border border-ink-200 rounded-xl text-sm font-bold" disabled={saving}>Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold disabled:opacity-50">
                {saving ? "Sending..." : "Broadcast Alert"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}