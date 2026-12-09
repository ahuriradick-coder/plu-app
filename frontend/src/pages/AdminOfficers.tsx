import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, Plus, Pencil, Trash2, X, Search } from "lucide-react";

interface Officer {
  id: string;
  poNumber: string;
  name: string;
  role: string;
  location: string;
  level: string;
  region?: string;
  district?: string;
  phone?: string;
  email?: string;
  bio?: string;
  appointedAt?: string;
  termEndsAt?: string;
  status: string;
  publicContact: boolean;
  displayOrder: number;
}

const LEVELS = ["national", "regional", "district", "subcounty", "village"];
const STATUSES = ["ACTIVE", "SUSPENDED", "RETIRED"];

const EMPTY_FORM = {
  poNumber: "", name: "", role: "", location: "",
  level: "district", region: "", district: "", phone: "", email: "",
  bio: "", appointedAt: "", termEndsAt: "", status: "ACTIVE",
  publicContact: false, displayOrder: 0,
};

export default function AdminOfficers() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [officers, setOfficers] = useState<Officer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Officer | null>(null);
  const [form, setForm] = useState<any>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(api("/officers/admin/all?limit=200"), {
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error("fetch failed");
      const data = await r.json();
      setOfficers(data.officers || []);
    } catch {
      setError("Could not load officers");
    } finally {
      setLoading(false);
    }
  }

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEdit(o: Officer) {
    setEditing(o);
    setForm({
      poNumber: o.poNumber || "",
      name: o.name || "",
      role: o.role || "",
      location: o.location || "",
      level: o.level || "district",
      region: o.region || "",
      district: o.district || "",
      phone: o.phone || "",
      email: o.email || "",
      bio: o.bio || "",
      appointedAt: o.appointedAt ? o.appointedAt.slice(0, 10) : "",
      termEndsAt: o.termEndsAt ? o.termEndsAt.slice(0, 10) : "",
      status: o.status || "ACTIVE",
      publicContact: !!o.publicContact,
      displayOrder: o.displayOrder || 0,
    });
    setModalOpen(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const body = JSON.stringify(form);
      const headers = {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      };
      const url = editing ? api("/officers/" + editing.id) : api("/officers");
      const method = editing ? "PATCH" : "POST";
      const r = await fetch(url, { method, headers, body });
      if (!r.ok) {
        const err = await r.json().catch(() => ({}));
        throw new Error(err.error || "Save failed");
      }
      notify.success(editing ? "Officer updated" : "Officer added");
      setModalOpen(false);
      load();
    } catch (err: any) {
      notify.error(err.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function retire(o: Officer) {
    if (!confirm("Retire " + o.name + "? They will be removed from public listing.")) return;
    try {
      const r = await fetch(api("/officers/" + o.id), {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      notify.success(o.name + " retired");
      load();
    } catch {
      notify.error("Retire failed");
    }
  }

  const filtered = officers.filter(o => {
    if (levelFilter !== "all" && o.level !== levelFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (o.name + o.poNumber + o.role + (o.district || "")).toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-ink-50 pb-24">
      <div className="bg-ink-900 h-16 flex items-center px-4">
        <button onClick={() => navigate("/admin")} className="flex items-center gap-2 text-white">
          <ArrowLeft className="w-5 h-5" /> Back to Admin
        </button>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-2xl font-black text-ink-900">Manage Officers</h1>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 transition">
            <Plus className="w-4 h-4" /> Add Officer
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-4 border border-ink-100 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-ink-400" />
            <input
              placeholder="Search by name, PO number, role, district..."
              className="w-full pl-10 pr-3 py-2 border border-ink-200 rounded-xl text-sm"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => setLevelFilter("all")} className={"px-3 py-1.5 rounded-full text-xs font-bold " + (levelFilter === "all" ? "bg-plu-yellow text-ink-900" : "bg-ink-100 text-ink-600")}>All</button>
            {LEVELS.map(lv => (
              <button key={lv} onClick={() => setLevelFilter(lv)} className={"px-3 py-1.5 rounded-full text-xs font-bold capitalize " + (levelFilter === lv ? "bg-plu-yellow text-ink-900" : "bg-ink-100 text-ink-600")}>{lv}</button>
            ))}
          </div>
        </div>

        {loading && <div className="text-center py-8 text-ink-500">Loading...</div>}
        {error && <div className="bg-rose-50 text-rose-700 p-4 rounded-xl">{error}</div>}

        {!loading && !error && (
          <div className="bg-white rounded-2xl shadow-lg border border-ink-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-ink-50 text-ink-700">
                <tr>
                  <th className="text-left p-3 font-bold">PO #</th>
                  <th className="text-left p-3 font-bold">Name</th>
                  <th className="text-left p-3 font-bold">Role</th>
                  <th className="text-left p-3 font-bold">Level</th>
                  <th className="text-left p-3 font-bold">District</th>
                  <th className="text-left p-3 font-bold">Status</th>
                  <th className="text-right p-3 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id} className="border-t border-ink-100 hover:bg-ink-50/50">
                    <td className="p-3 font-mono text-xs">{o.poNumber}</td>
                    <td className="p-3 font-bold">{o.name}</td>
                    <td className="p-3 text-ink-600">{o.role}</td>
                    <td className="p-3 capitalize text-ink-600">{o.level}</td>
                    <td className="p-3 text-ink-600">{o.district || "-"}</td>
                    <td className="p-3">
                      <span className={"px-2 py-0.5 rounded-full text-xs font-bold " + (o.status === "ACTIVE" ? "bg-emerald-100 text-emerald-700" : o.status === "RETIRED" ? "bg-ink-100 text-ink-500" : "bg-amber-100 text-amber-700")}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button onClick={() => openEdit(o)} className="p-1.5 text-ink-600 hover:bg-ink-100 rounded-lg" title="Edit">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => retire(o)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg" title="Retire">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-ink-400">No officers found</td>
                  </tr>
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
              <h2 className="text-lg font-bold">{editing ? "Edit Officer" : "Add Officer"}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold text-ink-600">PO Number *</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.poNumber} onChange={e => setForm({ ...form, poNumber: e.target.value })} required placeholder="PLU-NAT-007" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Name *</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Role *</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required placeholder="National Chairperson" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Level *</span>
                <select className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg capitalize" value={form.level} onChange={e => setForm({ ...form, level: e.target.value })}>
                  {LEVELS.map(lv => <option key={lv} value={lv}>{lv}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Region</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })} placeholder="Central" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">District</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} placeholder="Kampala" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Location</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Status</span>
                <select className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Phone</span>
                <input className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+256..." />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Email</span>
                <input type="email" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Appointed At</span>
                <input type="date" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.appointedAt} onChange={e => setForm({ ...form, appointedAt: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Term Ends</span>
                <input type="date" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.termEndsAt} onChange={e => setForm({ ...form, termEndsAt: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-ink-600">Display Order</span>
                <input type="number" className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: Number(e.target.value) })} />
              </label>
              <label className="flex items-center gap-2 mt-6">
                <input type="checkbox" checked={form.publicContact} onChange={e => setForm({ ...form, publicContact: e.target.checked })} className="w-4 h-4" />
                <span className="text-sm font-bold text-ink-700">Show phone/email publicly</span>
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-bold text-ink-600">Bio</span>
              <textarea className="w-full mt-1 px-3 py-2 border border-ink-200 rounded-lg" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Brief description of responsibilities..." />
            </label>

            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-ink-200 rounded-xl text-sm font-bold" disabled={saving}>Cancel</button>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold disabled:opacity-50">
                {saving ? "Saving..." : (editing ? "Save Changes" : "Add Officer")}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}