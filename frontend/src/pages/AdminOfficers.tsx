import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

const OFFICERS = [
  { id: 1, poNumber: "PLU-NAT-001", name: "Kainerugaba Muhoozi", role: "National Chairman",      level: "National", district: "Kampala",   status: "ACTIVE" },
  { id: 2, poNumber: "PLU-NAT-002", name: "Justine Lumumba",     role: "Secretary General",      level: "National", district: "Kampala",   status: "ACTIVE" },
  { id: 3, poNumber: "PLU-NAT-003", name: "Balaam Barugahara",   role: "Youth Coordinator",      level: "National", district: "Kampala",   status: "ACTIVE" },
  { id: 4, poNumber: "PLU-REG-001", name: "Okot Michael",        role: "Northern Coordinator",   level: "Regional", district: "Gulu",      status: "ACTIVE" },
  { id: 5, poNumber: "PLU-REG-002", name: "Nakato Sarah",        role: "Central Coordinator",    level: "Regional", district: "Kampala",   status: "ACTIVE" },
  { id: 6, poNumber: "PLU-REG-003", name: "Wanyama Peter",       role: "Eastern Coordinator",    level: "Regional", district: "Mbale",     status: "RETIRED" },
  { id: 7, poNumber: "PLU-DIS-001", name: "Ssekandi Joseph",     role: "Kampala District Chair", level: "District", district: "Kampala",   status: "ACTIVE" },
  { id: 8, poNumber: "PLU-DIS-002", name: "Nabukeera Aisha",     role: "Wakiso District Chair",  level: "District", district: "Wakiso",    status: "ACTIVE" },
];

export default function AdminOfficers() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");

  const filtered = OFFICERS.filter(o => {
    if (level !== "all" && o.level.toLowerCase() !== level) return false;
    if (search && !(o.name + o.poNumber + o.role + o.district).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const statusTone = (s: string) => s === "ACTIVE" ? "success" as const : s === "RETIRED" ? "neutral" as const : "warning" as const;

  return (
    <div className="animate-page-in">
      <PageHeader icon={<Search className="w-5 h-5" />} title="Manage Officers" description="National, regional and district leadership"
        actions={<Button variant="ghost" size="sm" onClick={() => navigate("/admin")}><ArrowLeft className="w-4 h-4" /> Back</Button>} />

      <Card className="mb-4"><CardBody className="space-y-3">
        <Input placeholder="Search officers..." value={search} onChange={e => setSearch(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {["all", "national", "regional", "district"].map(lv => (
            <button key={lv} onClick={() => setLevel(lv)} className={"px-3 py-1.5 rounded-full text-xs font-bold capitalize transition " + (level === lv ? "bg-accent text-[var(--plu-accent-contrast)]" : "bg-surface-alt text-muted hover:bg-border")}>{lv === "all" ? "All" : lv}</button>
          ))}
        </div>
      </CardBody></Card>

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
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} className="border-t border-border hover:bg-surface-alt/50">
                <td className="p-3 font-mono text-xs text-text">{o.poNumber}</td>
                <td className="p-3 font-bold text-text">{o.name}</td>
                <td className="p-3 text-muted">{o.role}</td>
                <td className="p-3 capitalize text-muted">{o.level}</td>
                <td className="p-3 text-muted">{o.district}</td>
                <td className="p-3"><Badge tone={statusTone(o.status)}>{o.status}</Badge></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-subtle">No officers found</td></tr>}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
