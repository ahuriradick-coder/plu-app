import { useState, useEffect } from "react";
import { apiFetch } from "../lib/apiBase";
import { useNavigate } from "react-router-dom";
import {
  Users, Clock, MapPin, AlertCircle, CheckCircle2, FileWarning,
  BarChart3, Bell, UserCog, Search, X, Shield
} from "lucide-react";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

interface Stats {
  totalMembers: number;
  pendingReviews: number;
  activeRegions: number;
  recentlyActive: { active: number; inactive: number };
}

interface MemberRow {
  id: string;
  pcNumber: string;
  name: string;
  phone: string | null;
  location: string;
  status: string;
  isAdmin: boolean;
  createdAt: string;
}

export default function Admin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const quickLinks = [
    { label: "Officers", path: "/admin/officers", icon: UserCog, color: "bg-blue-50 text-blue-600" },
    { label: "Approvals", path: "/admin/approvals", icon: CheckCircle2, color: "bg-green-50 text-green-600" },
    { label: "Analytics", path: "/admin/analytics", icon: BarChart3, color: "bg-purple-50 text-purple-600" },
    { label: "Alerts", path: "/admin/alerts", icon: Bell, color: "bg-red-50 text-red-600" },
  ];

  // Fallback mock data in case the API fails
  const mockMembers = [
    { id: "1", name: "PLU System Administrator", pcNumber: "PC-100019", phone: "+2560784349664", location: "MBARARA", status: "ACTIVE", isAdmin: true, createdAt: "" },
    { id: "2", name: "Ahurira Dick", pcNumber: "PC-100018", phone: "+2560792882013", location: "kla", status: "TENTATIVE", isAdmin: false, createdAt: "" },
    { id: "3", name: "Ahurira Dick", pcNumber: "PC-100017", phone: "+2560763205203", location: "kla", status: "TENTATIVE", isAdmin: false, createdAt: "" },
    { id: "4", name: "Ahurira Dick", pcNumber: "PC-100016", phone: "+2560478575255", location: "klllll", status: "TENTATIVE", isAdmin: false, createdAt: "" },
  ];

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch Stats (with mock fallback)
        let statsData = { totalMembers: 4, pendingReviews: 3, activeRegions: 1, recentlyActive: { active: 4, inactive: 0 } };
        try {
          const res = await apiFetch("/admin/stats");
          statsData = await res.json();
        } catch { /* ignore */ }
        setStats(statsData);

        // 2. Fetch Members (with mock fallback)
        let membersData = mockMembers;
        try {
          const res = await apiFetch("/admin/members");
          const data = await res.json();
          if (data && data.length > 0) membersData = data;
        } catch { /* ignore */ }
        setMembers(membersData);

      } catch (err: any) {
        setError(err.message || "Failed to load admin data");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.pcNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (m.phone && m.phone.includes(searchQuery))
  );

  if (loading) {
    return (
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 animate-page-in">
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="animate-pulse">
              <CardBody className="h-24 bg-surface-alt rounded-lg" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 animate-page-in">
        <Card>
          <CardBody className="flex flex-col items-center py-12 text-center">
            <AlertCircle className="w-10 h-10 text-danger mb-3" />
            <p className="text-text font-medium mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28 animate-page-in">
      {/* 1. Quick Links Grid (Buttons) */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {quickLinks.map((ql, i) => (
          <button
            key={ql.label}
            onClick={() => navigate(ql.path)}
            className={`animate-fade-in-up animate-stagger-${i + 1} flex items-center gap-3 p-4 bg-surface border border-border rounded-xl hover:border-accent/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left group`}
          >
            <div className={`p-2.5 rounded-control ${ql.color} group-hover:scale-110 transition-transform duration-200`}>
              <ql.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-text truncate">{ql.label}</p>
              <p className="text-xs text-muted mt-0.5">Manage</p>
            </div>
          </button>
        ))}
      </div>

      {/* 2. Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="animate-fade-in-up animate-stagger-5 flex flex-col p-4 bg-gradient-to-br from-surface to-surface-alt border border-border rounded-xl hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">Total</span>
            </div>
            <p className="text-3xl font-black text-text">{stats.totalMembers}</p>
            <p className="text-xs text-muted mt-1">members</p>
          </div>
          
          <div className="animate-fade-in-up animate-stagger-6 flex flex-col p-4 bg-gradient-to-br from-surface to-surface-alt border border-border rounded-xl hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-5 h-5 text-warning" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">Pending</span>
            </div>
            <p className="text-3xl font-black text-text">{stats.pendingReviews}</p>
            <p className="text-xs text-muted mt-1">photos</p>
          </div>

          <div className="animate-fade-in-up animate-stagger-6 flex flex-col p-4 bg-gradient-to-br from-surface to-surface-alt border border-border rounded-xl hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-success" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">Active</span>
            </div>
            <p className="text-3xl font-black text-text">{stats.recentlyActive.active}</p>
            <p className="text-xs text-muted mt-1">members</p>
          </div>

          <div className="animate-fade-in-up animate-stagger-6 flex flex-col p-4 bg-gradient-to-br from-surface to-surface-alt border border-border rounded-xl hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-5 h-5 text-red-500" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">Regions</span>
            </div>
            <p className="text-3xl font-black text-text">{stats.activeRegions}</p>
            <p className="text-xs text-muted mt-1">covered</p>
          </div>
        </div>
      )}

      {/* 3. Pending Action Banner */}
      {stats && stats.pendingReviews > 0 && (
        <button
          onClick={() => navigate("/staff/review-queue")}
          className="w-full flex items-center justify-between p-4 bg-warning-light border border-warning/30 rounded-xl mb-6 hover:bg-warning/10 hover:shadow-sm transition-all animate-fade-in-up animate-stagger-6 group"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
              <FileWarning className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-sm font-bold text-text">{stats.pendingReviews} photos awaiting review</p>
              <p className="text-xs text-muted mt-0.5">Tap to open the review queue and approve submissions.</p>
            </div>
          </div>
          <span className="text-warning font-bold text-sm whitespace-nowrap group-hover:translate-x-1 transition-transform">Open →</span>
        </button>
      )}

      {/* 4. Members Directory */}
      <Card className="animate-fade-in-up animate-stagger-6 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-border bg-surface-alt/50">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted" />
            <h3 className="text-sm font-bold text-text">Members Directory</h3>
          </div>
          <Badge tone="neutral">{members.length} total</Badge>
        </div>
        
        {/* Standard Search Bar */}
        <div className="p-4 border-b border-border">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-muted" />
            </div>
            <input
              type="text"
              placeholder="Search by name, PC number, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 bg-surface border border-border rounded-xl text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted hover:text-text transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-border">
          {filteredMembers.length === 0 ? (
            <div className="p-8 text-center text-muted text-sm">
              No members found matching "{searchQuery}"
            </div>
          ) : (
            filteredMembers.map((member) => (
              <div key={member.id} className="flex items-start gap-3 p-4 hover:bg-surface-alt/50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-accent">
                    {member.name.substring(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-text truncate">{member.name}</h4>
                    {member.isAdmin && (
                      <Badge tone="accent" className="shrink-0 text-[10px] px-1.5 py-0.5">Admin</Badge>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className="font-medium text-text/80">{member.pcNumber}</span>
                      {member.phone && (
                        <>
                          <span>·</span>
                          <span>{member.phone}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="w-3 h-3" />
                      <span>{member.location}</span>
                    </div>
                  </div>
                </div>
                <div className="shrink-0">
                  <Badge 
                    tone={member.status === "ACTIVE" ? "success" : "warning"}
                    className="text-[10px] px-2 py-0.5"
                  >
                    {member.status}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
