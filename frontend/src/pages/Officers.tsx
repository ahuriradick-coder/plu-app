import { useState, useMemo, useEffect } from "react";
import { Users, Search, MapPin, Phone, Mail, ChevronRight, Shield, Award, Filter } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

type Level = "national" | "regional" | "district";
type Officer = {
  id: string;
  poNumber: string;
  name: string;
  role: string;
  level: Level;
  region: string;
  district: string;
  phone?: string;
  email?: string;
  showContact: boolean;
  appointedAt: string;
};

const OFFICERS: Officer[] = [
  // ───── NATIONAL EXECUTIVE ─────
  { id: "n1", poNumber: "PLU-NAT-001", name: "Kainerugaba Muhoozi",    role: "National Chairman",              level: "national", region: "Central", district: "Kampala",    appointedAt: "2024-03-15", showContact: false },
  { id: "n2", poNumber: "PLU-NAT-002", name: "Justine Lumumba",        role: "Secretary General",               level: "national", region: "Central", district: "Kampala",    appointedAt: "2024-03-15", showContact: false },
  { id: "n3", poNumber: "PLU-NAT-003", name: "Balaam Barugahara",      role: "National Youth Coordinator",      level: "national", region: "Central", district: "Kampala",    appointedAt: "2024-03-20", showContact: true,  phone: "+256 700 100 001" },
  { id: "n4", poNumber: "PLU-NAT-004", name: "Sarah Nanyondo",         role: "Women's League Chairperson",      level: "national", region: "Central", district: "Wakiso",     appointedAt: "2024-03-22", showContact: false },
  { id: "n5", poNumber: "PLU-NAT-005", name: "Michael Okello",         role: "National Treasurer",              level: "national", region: "Northern", district: "Gulu",      appointedAt: "2024-03-25", showContact: false },
  { id: "n6", poNumber: "PLU-NAT-006", name: "Mary Aciro",             role: "Legal Advisor",                   level: "national", region: "Northern", district: "Lira",      appointedAt: "2024-04-01", showContact: true,  email: "legal@plu.ug" },

  // ───── REGIONAL COORDINATORS ─────
  { id: "r1", poNumber: "PLU-REG-001", name: "Okot Michael",           role: "Northern Region Coordinator",     level: "regional", region: "Northern", district: "Gulu",      appointedAt: "2024-05-10", showContact: true,  phone: "+256 700 200 001" },
  { id: "r2", poNumber: "PLU-REG-002", name: "Nakato Sarah",           role: "Central Region Coordinator",      level: "regional", region: "Central",  district: "Kampala",   appointedAt: "2024-05-10", showContact: true,  phone: "+256 700 200 002" },
  { id: "r3", poNumber: "PLU-REG-003", name: "Wanyama Peter",          role: "Eastern Region Coordinator",      level: "regional", region: "Eastern",  district: "Mbale",     appointedAt: "2024-05-12", showContact: true,  phone: "+256 700 200 003" },
  { id: "r4", poNumber: "PLU-REG-004", name: "Atim Grace",             role: "Western Region Coordinator",      level: "regional", region: "Western",  district: "Mbarara",   appointedAt: "2024-05-12", showContact: false },
  { id: "r5", poNumber: "PLU-REG-005", name: "Ssemakula David",        role: "Kampala Metropolitan Coordinator",level: "regional", region: "Central",  district: "Kampala",   appointedAt: "2024-05-15", showContact: true,  phone: "+256 700 200 005" },

  // ───── DISTRICT OFFICERS ─────
  { id: "d1",  poNumber: "PLU-DIS-001", name: "Ssekandi Joseph",       role: "Kampala District Chair",          level: "district", region: "Central",  district: "Kampala",   appointedAt: "2024-06-01", showContact: false },
  { id: "d2",  poNumber: "PLU-DIS-002", name: "Nabukeera Aisha",       role: "Wakiso District Chair",           level: "district", region: "Central",  district: "Wakiso",    appointedAt: "2024-06-01", showContact: false },
  { id: "d3",  poNumber: "PLU-DIS-003", name: "Odongo Patrick",        role: "Gulu District Chair",             level: "district", region: "Northern", district: "Gulu",      appointedAt: "2024-06-03", showContact: false },
  { id: "d4",  poNumber: "PLU-DIS-004", name: "Auma Beatrice",         role: "Lira District Chair",             level: "district", region: "Northern", district: "Lira",      appointedAt: "2024-06-03", showContact: false },
  { id: "d5",  poNumber: "PLU-DIS-005", name: "Tumwebaze Alice",       role: "Mbarara District Chair",          level: "district", region: "Western",  district: "Mbarara",   appointedAt: "2024-06-05", showContact: false },
  { id: "d6",  poNumber: "PLU-DIS-006", name: "Masaba Collins",        role: "Mbale District Chair",            level: "district", region: "Eastern",  district: "Mbale",     appointedAt: "2024-06-05", showContact: false },
  { id: "d7",  poNumber: "PLU-DIS-007", name: "Aciro Betty",           role: "Arua District Chair",             level: "district", region: "Northern", district: "Arua",      appointedAt: "2024-06-08", showContact: false },
  { id: "d8",  poNumber: "PLU-DIS-008", name: "Byaruhanga Moses",      role: "Fort Portal City Chair",          level: "district", region: "Western",  district: "Fort Portal", appointedAt: "2024-06-08", showContact: false },
  { id: "d9",  poNumber: "PLU-DIS-009", name: "Namukasa Ruth",         role: "Jinja District Chair",            level: "district", region: "Eastern",  district: "Jinja",     appointedAt: "2024-06-10", showContact: false },
  { id: "d10", poNumber: "PLU-DIS-010", name: "Opio Simon",            role: "Soroti District Chair",           level: "district", region: "Eastern",  district: "Soroti",    appointedAt: "2024-06-10", showContact: false },
  { id: "d11", poNumber: "PLU-DIS-011", name: "Nassiwa Rebecca",       role: "Mukono District Chair",           level: "district", region: "Central",  district: "Mukono",    appointedAt: "2024-06-12", showContact: false },
  { id: "d12", poNumber: "PLU-DIS-012", name: "Kizza Emmanuel",        role: "Masaka District Chair",           level: "district", region: "Central",  district: "Masaka",    appointedAt: "2024-06-12", showContact: false },
  { id: "d13", poNumber: "PLU-DIS-013", name: "Mugisha Ronald",        role: "Hoima District Chair",            level: "district", region: "Western",  district: "Hoima",     appointedAt: "2024-06-14", showContact: false },
  { id: "d14", poNumber: "PLU-DIS-014", name: "Nankya Joan",           role: "Kayunga District Chair",          level: "district", region: "Central",  district: "Kayunga",   appointedAt: "2024-06-14", showContact: false },
  { id: "d15", poNumber: "PLU-DIS-015", name: "Acaye Denis",           role: "Kitgum District Chair",           level: "district", region: "Northern", district: "Kitgum",    appointedAt: "2024-06-16", showContact: false },
  { id: "d16", poNumber: "PLU-DIS-016", name: "Ainembabazi Joan",      role: "Rukungiri District Chair",        level: "district", region: "Western",  district: "Rukungiri", appointedAt: "2024-06-16", showContact: false },
];

const LEVEL_COLOURS: Record<Level, { bg: string; text: string; ring: string }> = {
  national: { bg: "bg-accent/10",  text: "text-accent",  ring: "ring-accent/20"  },
  regional: { bg: "bg-info/10",    text: "text-info",    ring: "ring-info/20"    },
  district: { bg: "bg-warning/10", text: "text-warning", ring: "ring-warning/20" },
};

const LEVEL_LABELS: Record<Level, string> = {
  national: "National",
  regional: "Regional",
  district: "District",
};

const PAGE_SIZE = 10;

export default function Officers() {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [regionFilter, setRegionFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => { setPage(1); }, [search, levelFilter, regionFilter]);

  const regions = useMemo(
    () => Array.from(new Set(OFFICERS.map(o => o.region))).sort(),
    []
  );

  const filtered = useMemo(() => {
    return OFFICERS.filter(o => {
      if (levelFilter !== "all" && o.level !== levelFilter) return false;
      if (regionFilter !== "all" && o.region !== regionFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${o.name} ${o.poNumber} ${o.role} ${o.district} ${o.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, levelFilter, regionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="animate-page-in">
      <PageHeader
        icon={<Users className="w-5 h-5" />}
        title="Officers Directory"
        description="National, regional and district leadership of the Patriotic League of Uganda."
      />

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="card-lift animate-stagger-1"><CardBody>
          <p className="text-[10px] uppercase font-bold text-subtle tracking-wider mb-1">National</p>
          <p className="text-2xl font-extrabold text-accent tabular-nums">{OFFICERS.filter(o => o.level === "national").length}</p>
        </CardBody></Card>
        <Card className="card-lift animate-stagger-2"><CardBody>
          <p className="text-[10px] uppercase font-bold text-subtle tracking-wider mb-1">Regional</p>
          <p className="text-2xl font-extrabold text-info tabular-nums">{OFFICERS.filter(o => o.level === "regional").length}</p>
        </CardBody></Card>
        <Card className="card-lift animate-stagger-3"><CardBody>
          <p className="text-[10px] uppercase font-bold text-subtle tracking-wider mb-1">District</p>
          <p className="text-2xl font-extrabold text-warning tabular-nums">{OFFICERS.filter(o => o.level === "district").length}</p>
        </CardBody></Card>
      </div>

      {/* Filters */}
      <Card className="mb-4">
        <CardBody className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-subtle pointer-events-none" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, PO number, role, or district..."
              className="w-full h-11 pl-10 pr-3 bg-surface border border-border rounded-control text-sm text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-subtle shrink-0" />
            {(["all", "national", "regional", "district"] as const).map(lv => (
              <button
                key={lv}
                onClick={() => setLevelFilter(lv)}
                className={"px-3 py-1.5 rounded-full text-xs font-bold capitalize transition " +
                  (levelFilter === lv
                    ? "bg-accent text-white"
                    : "bg-surface-alt text-muted hover:bg-border")}
              >
                {lv === "all" ? "All Levels" : LEVEL_LABELS[lv]}
              </button>
            ))}
            <span className="w-px h-5 bg-border mx-1" />
            <select
              value={regionFilter}
              onChange={e => setRegionFilter(e.target.value)}
              className="h-8 px-2 bg-surface-alt border border-border rounded-full text-xs font-bold text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <option value="all">All Regions</option>
              {regions.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </CardBody>
      </Card>

      {/* Results header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-muted">
          <span className="font-bold text-text">{filtered.length}</span> officer{filtered.length !== 1 ? "s" : ""}
          {filtered.length > PAGE_SIZE && (
            <span className="text-subtle"> · Page {page} of {totalPages}</span>
          )}
        </p>
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="space-y-2">
          {[1,2,3,4,5].map(i => (
            <Card key={i}><CardBody>
              <div className="flex items-center gap-3 animate-pulse">
                <div className="w-12 h-12 rounded-full bg-surface-alt" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-surface-alt rounded w-1/3" />
                  <div className="h-2 bg-surface-alt rounded w-1/2" />
                </div>
              </div>
            </CardBody></Card>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && filtered.length === 0 && (
        <Card><CardBody>
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-subtle mx-auto mb-3" />
            <p className="font-bold text-text mb-1">No officers found</p>
            <p className="text-sm text-muted">Try adjusting your search or filters.</p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={() => { setSearch(""); setLevelFilter("all"); setRegionFilter("all"); }}>
              Clear all filters
            </Button>
          </div>
        </CardBody></Card>
      )}

      {/* Results list */}
      {!loading && filtered.length > 0 && (
        <div className="space-y-2">
          {pageItems.map((o, i) => {
            const c = LEVEL_COLOURS[o.level];
            const initials = o.name.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
            return (
              <Card key={o.id} className={`card-lift animate-stagger-${Math.min(i + 1, 6)} group`}>
                <CardBody>
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0 ring-2 ${c.bg} ${c.text} ${c.ring}`}>
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-bold text-text text-[15px] truncate">{o.name}</h3>
                        <Badge tone={o.level === "national" ? "accent" : o.level === "regional" ? "info" : "warning"}>
                          {LEVEL_LABELS[o.level]}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted mb-1">{o.role}</p>
                      <div className="flex items-center gap-3 text-xs text-subtle flex-wrap">
                        <span className="font-mono">{o.poNumber}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {o.district}, {o.region}
                        </span>
                        {o.showContact && o.phone && (
                          <span className="flex items-center gap-1 text-info">
                            <Phone className="w-3 h-3" /> {o.phone}
                          </span>
                        )}
                        {o.showContact && o.email && (
                          <span className="flex items-center gap-1 text-info">
                            <Mail className="w-3 h-3" /> {o.email}
                          </span>
                        )}
                      </div>
                    </div>
                    <button className="p-2 rounded-control hover:bg-surface-alt text-subtle group-hover:text-accent transition-colors shrink-0">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {!loading && filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>
            ← Prev
          </Button>
          <p className="text-sm text-muted">Page {page} of {totalPages}</p>
          <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
            Next →
          </Button>
        </div>
      )}
    </div>
  );
}
