import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, Plus, Pencil, Trash2, X, Search } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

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

  const statusTone = (s: string) => {
    if (s === "ACTIVE")  return "success" as const;
    if (s === "RETIRED") return "neutral" as const;
    return "warning" as const;
  };

  return (
    <>
      <PageHeader
        title="Manage Officers"
        description="Assign, edit, and retire national and regional officers."
        actions={
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate("/admin")}>
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            <Button size="sm" onClick={openAdd}>
              <Plus className="w-4 h-4" /> Add Officer
            </Button>
          </div>
        }
      />

      <Card className="mb-4"><CardBody className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-subtle pointer-events-none" />
          <input
            placeholder="Search by name, PO number, role, district..."
            className="w-full h-11 pl-10 pr-3 bg-surface border border-border rounded-control text-sm text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setLevelFilter("all")} className={"px-3 py-1.5 rounded-full text-xs font-bold " + (levelFilter === "all" ? "bg-accent text-white" : "bg-surface-alt text-muted")}>All</button>
          {LEVELS.map(lv => (
            <button key={lv} onClick={() => setLevelFilter(lv)} className={"px-3 py-1.5 rounded-full text-xs font-bold capitalize " + (levelFilter === lv ? "bg-accent text-white" : "bg-surface-alt text-muted")}>{lv}</button>
          ))}
        </div>
      </CardBody></Card>

      {loading && <div className="text-center py-8 text-muted">Loading...</div>}
      {error && <div className="bg-error/10 text-error p-4 rounded-card">{error}</div>}

      {!loading && !error && (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-alt text-muted">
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
                <tr key={o.id} className="border-t border-border hover:bg-surface-alt/50">
                  <td className="p-3 font-mono text-xs text-text">{o.poNumber}</td>
                  <td className="p-3 font-bold text-text">{o.name}</td>
                  <td className="p-3 text-muted">{o.role}</td>
                  <td className="p-3 capitalize text-muted">{o.level}</td>
                  <td className="p-3 text-muted">{o.district || "-"}</td>
                  <td className="p-3"><Badge tone={statusTone(o.status)}>{o.status}</Badge></td>
                  <td className="p-3 text-right">
                    <button onClick={() => openEdit(o)} className="p-1.5 text-muted hover:bg-surface-alt rounded-lg" title="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => retire(o)} className="p-1.5 text-error hover:bg-error/10 rounded-lg" title="Retire">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="p-6 text-center text-subtle">No officers found</td></tr>
              )}
            </tbody>
          </table>
        </Card>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setModalOpen(false)}>
          <form onSubmit={save} onClick={e => e.stopPropagation()} className="bg-surface rounded-2xl shadow-2xl max-w-2xl w-full my-8 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-text">{editing ? "Edit Officer" : "Add Officer"}</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-muted"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-bold text-muted">PO Number *</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.poNumber} onChange={e => setForm({ ...form, poNumber: e.target.value })} required placeholder="PLU-NAT-007" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Name *</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Role *</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required placeholder="National Chairperson" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Level *</span>
                <select className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text capitalize focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.level} onChange={e => setForm({ ...form, level: e.target.value })}>
                  {LEVELS.map(lv => <option key={lv} value={lv}>{lv}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Region</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })} placeholder="Central" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">District</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} placeholder="Kampala" />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Location</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Status</span>
                <select className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Phone</span>
                <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+256..." />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Email</span>
                <input type="email" className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Appointed At</span>
                <input type="date" className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.appointedAt} onChange={e => setForm({ ...form, appointedAt: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Term Ends</span>
                <input type="date" className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.termEndsAt} onChange={e => setForm({ ...form, termEndsAt: e.target.value })} />
              </label>
              <label className="block">
                <span className="text-xs font-bold text-muted">Display Order</span>
                <input type="number" className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: Number(e.target.value) })} />
              </label>
              <label className="flex items-center gap-2 mt-6">
                <input type="checkbox" checked={form.publicContact} onChange={e => setForm({ ...form, publicContact: e.target.checked })} className="w-4 h-4 accent-accent" />
                <span className="text-sm font-bold text-text">Show phone/email publicly</span>
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-bold text-muted">Bio</span>
              <textarea className="w-full mt-1 px-3 py-2 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Brief description of responsibilities..." />
            </label>

            <div className="flex gap-2 justify-end pt-2">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)} disabled={saving}>Cancel</Button>
              <Button type="submit" disabled={saving} loading={saving}>
                {saving ? "Saving..." : (editing ? "Save Changes" : "Add Officer")}
              </Button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
