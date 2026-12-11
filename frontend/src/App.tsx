import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { useAuth } from "./lib/auth";
import { RequireRole } from "./components/RequireRole";
import { RoleGuard } from "./components/RoleGuard";

// Core Pages
const Splash = lazy(() => import("./pages/Splash"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Verify = lazy(() => import("./pages/Verify"));
const MyCard = lazy(() => import("./pages/MyCard"));
const Endorse = lazy(() => import("./pages/Endorse"));
const Events = lazy(() => import("./pages/Events"));
const Notifications = lazy(() => import("./pages/Notifications"));
const More = lazy(() => import("./pages/More"));
const Consent = lazy(() => import("./pages/Consent"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Admin & Staff Pages
const Admin = lazy(() => import("./pages/Admin"));
const AdminOfficers = lazy(() => import("./pages/AdminOfficers"));
const AdminApprovals = lazy(() => import("./pages/AdminApprovals"));
const AdminEvents = lazy(() => import("./pages/AdminEvents"));
const AdminAlerts = lazy(() => import("./pages/AdminAlerts"));
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));
const AdminBulkImport = lazy(() => import("./pages/AdminBulkImport"));
const AdminPhotos = lazy(() => import("./pages/AdminPhotos"));
const AdminPointsAward = lazy(() => import("./pages/AdminPointsAward"));
const ContentStudio = lazy(() => import("./pages/ContentStudio"));
const RetentionDashboard = lazy(() => import("./pages/RetentionDashboard"));

// Staff Dashboards (now live!)
const StaffLegal = lazy(() => import("./pages/staff/Legal"));
const StaffInvestigation = lazy(() => import("./pages/staff/Investigation"));
const StaffProsecution = lazy(() => import("./pages/staff/Prosecution"));
const StaffCourt = lazy(() => import("./pages/staff/Court"));
const StaffSuperadmin = lazy(() => import("./pages/staff/Superadmin"));
const StaffReviewQueue = lazy(() => import("./pages/staff/ReviewQueue"));
const StaffDash = lazy(() => import("./pages/staff/StaffDash"));

// Public & Governance Pages
const Landing = lazy(() => import("./pages/Landing"));
const Docs = lazy(() => import("./pages/Docs"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Manifesto = lazy(() => import("./pages/Manifesto"));
const PressGallery = lazy(() => import("./pages/PressGallery"));
const PublicStats = lazy(() => import("./pages/PublicStats"));
const PublicBios = lazy(() => import("./pages/PublicBios"));
const Donations = lazy(() => import("./pages/Donations"));
const LanguagePicker = lazy(() => import("./pages/LanguagePicker"));
const Officers = lazy(() => import("./pages/Officers"));
const Elections = lazy(() => import("./pages/Elections"));
const Nominations = lazy(() => import("./pages/Nominations"));
const Polls = lazy(() => import("./pages/Polls"));
const Delegates = lazy(() => import("./pages/Delegates"));
const ConflictOfInterest = lazy(() => import("./pages/ConflictOfInterest"));
const LeaderboardShare = lazy(() => import("./pages/LeaderboardShare"));
const Stories = lazy(() => import("./pages/Stories"));
const Social = lazy(() => import("./pages/Social"));

// Campaign & Specialized Pages
const FieldOps = lazy(() => import("./pages/FieldOps"));
const Canvassing = lazy(() => import("./pages/Canvassing"));
const PhoneBank = lazy(() => import("./pages/PhoneBank"));
const PolicyVoting = lazy(() => import("./pages/PolicyVoting"));
const EBallot = lazy(() => import("./pages/EBallot"));
const Rewards = lazy(() => import("./pages/Rewards"));
const Referral = lazy(() => import("./pages/Referral"));
const Training = lazy(() => import("./pages/Training"));
const LiveVideo = lazy(() => import("./pages/LiveVideo"));
const Passkey = lazy(() => import("./pages/Passkey"));
const SewaSelfie = lazy(() => import("./pages/SewaSelfie"));

// Corruption Pages
const CorrReport = lazy(() => import("./pages/corruption/Report"));
const CorrTrack = lazy(() => import("./pages/corruption/Track"));
const CorrWall = lazy(() => import("./pages/corruption/Wall"));

function Protected({ children }: { children: React.ReactNode }) {
  const token = useAuth((s: any) => s.token);
  if (!token) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-bg text-muted">Loading...</div>}>
        <Routes>
          {/* PUBLIC AUTH */}
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Splash />} />

          {/* PROTECTED APP */}
          <Route element={<Protected><AppShell /></Protected>}>
            
            {/* === CORE MEMBER === */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/more" element={<More />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/my-card" element={<MyCard />} />
            <Route path="/endorse" element={<Endorse />} />
            <Route path="/events" element={<Events />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/privacy/consent" element={<Consent />} />
            <Route path="/officers" element={<Officers />} />

            {/* === ADMIN === */}
            <Route path="/admin" element={<RequireRole allowedRoles={["admin"]}><Admin /></RequireRole>} />
            <Route path="/admin/officers" element={<RequireRole allowedRoles={["admin"]}><AdminOfficers /></RequireRole>} />
            <Route path="/admin/approvals" element={<RequireRole allowedRoles={["admin"]}><AdminApprovals /></RequireRole>} />
            <Route path="/admin/events" element={<RequireRole allowedRoles={["admin"]}><AdminEvents /></RequireRole>} />
            <Route path="/admin/alerts" element={<RequireRole allowedRoles={["admin"]}><AdminAlerts /></RequireRole>} />
            <Route path="/admin/analytics" element={<RequireRole allowedRoles={["admin"]}><AdminAnalytics /></RequireRole>} />
            <Route path="/admin/bulk-import" element={<RequireRole allowedRoles={["admin"]}><AdminBulkImport /></RequireRole>} />
            <Route path="/admin/photos" element={<RequireRole allowedRoles={["admin"]}><AdminPhotos /></RequireRole>} />
            <Route path="/admin/points" element={<RequireRole allowedRoles={["admin"]}><AdminPointsAward /></RequireRole>} />
            <Route path="/admin/content-studio" element={<RequireRole allowedRoles={["admin"]}><ContentStudio /></RequireRole>} />
            <Route path="/admin/retention" element={<RequireRole allowedRoles={["admin"]}><RetentionDashboard /></RequireRole>} />
            
            {/* === STAFF DASHBOARDS === */}
            <Route path="/staff/dash" element={<StaffDash role="staff" title="Staff Dashboard" color="legal" />} />
            <Route path="/staff/legal" element={<StaffLegal />} />
            <Route path="/staff/investigation" element={<StaffInvestigation />} />
            <Route path="/staff/prosecution" element={<StaffProsecution />} />
            <Route path="/staff/court" element={<StaffCourt />} />
            <Route path="/staff/superadmin" element={<StaffSuperadmin />} />
            <Route path="/staff/review-queue" element={<StaffReviewQueue />} />

            {/* === PUBLIC & DISCOVERY === */}
            <Route path="/landing" element={<Landing />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/press" element={<PressGallery />} />
            <Route path="/stats" element={<PublicStats />} />
            <Route path="/bios" element={<PublicBios />} />
            <Route path="/donations" element={<Donations />} />
            <Route path="/language" element={<LanguagePicker />} />

            {/* === GOVERNANCE === */}
            <Route path="/elections" element={<Elections />} />
            <Route path="/nominations" element={<Nominations />} />
            <Route path="/polls" element={<Polls />} />
            <Route path="/delegates" element={<Delegates />} />
            <Route path="/coi" element={<ConflictOfInterest />} />
            <Route path="/leaderboard" element={<LeaderboardShare />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/social" element={<Social />} />

            {/* === CAMPAIGN & FIELD OPS === */}
            <Route path="/field-ops" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN", "CANDIDATE", "FIELD_LEADER"]}><FieldOps /></RoleGuard>} />
            <Route path="/canvassing" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN", "CANDIDATE", "FIELD_LEADER"]}><Canvassing /></RoleGuard>} />
            <Route path="/phone-bank" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN", "CANDIDATE", "FIELD_LEADER"]}><PhoneBank /></RoleGuard>} />
            <Route path="/policy-voting" element={<PolicyVoting />} />
            <Route path="/e-ballot" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN", "POLLING_AGENT"]}><EBallot /></RoleGuard>} />

            {/* === MEMBER FEATURES === */}
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/referral" element={<Referral />} />
            <Route path="/training" element={<Training />} />

            {/* === SPECIALIZED === */}
            <Route path="/live-video" element={<LiveVideo />} />
            <Route path="/passkey" element={<Passkey />} />
            <Route path="/sewa-selfie" element={<SewaSelfie />} />

            {/* === CORRUPTION === */}
            <Route path="/corruption/report" element={<CorrReport />} />
            <Route path="/corruption/track" element={<CorrTrack />} />
            <Route path="/corruption/wall" element={<CorrWall />} />

          </Route>

          {/* FALLBACK */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}



