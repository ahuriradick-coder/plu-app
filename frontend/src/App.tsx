import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RoleGuard } from "./components/RoleGuard";
import BottomNav from "./components/BottomNav";

import Dashboard from "./pages/Dashboard";
import MyCard from "./pages/MyCard";
const Splash = lazy(() => import("./pages/Splash"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Events = lazy(() => import("./pages/Events"));
const Stories = lazy(() => import("./pages/Stories"));
const Social = lazy(() => import("./pages/Social"));
const Leaderboard = lazy(() => import("./pages/LeaderboardShare"));
const PressGallery = lazy(() => import("./pages/PressGallery"));
const LiveVideo = lazy(() => import("./pages/LiveVideo"));
const SewaSelfie = lazy(() => import("./pages/SewaSelfie"));
const Endorse = lazy(() => import("./pages/Endorse"));
const Delegates = lazy(() => import("./pages/Delegates"));
const Elections = lazy(() => import("./pages/Elections"));
const EBallot = lazy(() => import("./pages/EBallot"));
const Polls = lazy(() => import("./pages/Polls"));
const PolicyVoting = lazy(() => import("./pages/PolicyVoting"));
const Manifesto = lazy(() => import("./pages/Manifesto"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Docs = lazy(() => import("./pages/Docs"));
const Officers = lazy(() => import("./pages/Officers"));
const Consent = lazy(() => import("./pages/Consent"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminApprovals = lazy(() => import("./pages/AdminApprovals"));
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));
const AdminAlerts = lazy(() => import("./pages/AdminAlerts"));
const AdminOfficers = lazy(() => import("./pages/AdminOfficers"));
const AdminEvents = lazy(() => import("./pages/AdminEvents"));
const AdminPhotos = lazy(() => import("./pages/AdminPhotos"));
const AdminPoints = lazy(() => import("./pages/AdminPointsAward"));
const AdminBulkImport = lazy(() => import("./pages/AdminBulkImport"));
const AdminContentStudio = lazy(() => import("./pages/ContentStudio"));
const AdminRetention = lazy(() => import("./pages/RetentionDashboard"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-bg text-muted">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-card" element={<MyCard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/social" element={<Social />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/press" element={<PressGallery />} />
          <Route path="/live-video" element={<LiveVideo />} />
          <Route path="/sewa-selfie" element={<SewaSelfie />} />
          <Route path="/endorse" element={<Endorse />} />
          <Route path="/delegates" element={<Delegates />} />
          <Route path="/elections" element={<Elections />} />
          <Route path="/e-ballot" element={<EBallot />} />
          <Route path="/polls" element={<Polls />} />
          <Route path="/policy-voting" element={<PolicyVoting />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/officers" element={<Officers />} />
          <Route path="/consent" element={<Consent />} />
          <Route path="/admin" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><Admin /></RoleGuard>} />
          <Route path="/admin/approvals" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminApprovals /></RoleGuard>} />
          <Route path="/admin/analytics" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminAnalytics /></RoleGuard>} />
          <Route path="/admin/alerts" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminAlerts /></RoleGuard>} />
          <Route path="/admin/officers" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminOfficers /></RoleGuard>} />
          <Route path="/admin/events" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminEvents /></RoleGuard>} />
          <Route path="/admin/photos" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminPhotos /></RoleGuard>} />
          <Route path="/admin/points" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminPoints /></RoleGuard>} />
          <Route path="/admin/bulk-import" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminBulkImport /></RoleGuard>} />
          <Route path="/admin/content-studio" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminContentStudio /></RoleGuard>} />
          <Route path="/admin/retention" element={<RoleGuard allowedRoles={["SUPER_ADMIN", "PARTY_ADMIN"]}><AdminRetention /></RoleGuard>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <BottomNav />
    </BrowserRouter>
  );
}
