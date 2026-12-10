import { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import InstallPrompt from "./components/InstallPrompt";
import { useAuth } from "./lib/auth";
import Canvassing from "./pages/Canvassing";
import Rewards from "./pages/Rewards";
import Stories from "./pages/Stories";
import FieldOps from "./pages/FieldOps";
import PublicBios from "./pages/PublicBios";
import PressGallery from "./pages/PressGallery";
import Donations from "./pages/Donations";
import Polls from "./pages/Polls";
import Manifesto from "./pages/Manifesto";
import PhoneBank from "./pages/PhoneBank";
import Social from "./pages/Social";
import AdminPhotos from "./pages/AdminPhotos";
import Elections from "./pages/Elections";
import ContentStudio from "./pages/ContentStudio";
import PolicyVoting from "./pages/PolicyVoting";
import AdminPointsAward from "./pages/AdminPointsAward";
import EBallot from "./pages/EBallot";
import Delegates from "./pages/Delegates";
import SewaSelfie from "./pages/SewaSelfie";
import Referral from "./pages/Referral";
import ConflictOfInterest from "./pages/ConflictOfInterest";
import RetentionDashboard from "./pages/RetentionDashboard";
import LeaderboardShare from "./pages/LeaderboardShare";
import Nominations from "./pages/Nominations";
import LiveVideo from "./pages/LiveVideo";
import Passkey from "./pages/Passkey";
import Report from "./pages/Report";
import Layout from "./components/Layout";
import CommandPalette from "./components/CommandPalette";
import Splash from "./pages/Splash";
import LanguagePicker from "./pages/LanguagePicker";
import { STORAGE_KEY } from "./i18n/languages";
import PublicStats from "./pages/PublicStats";
import AdminBulkImport from "./pages/AdminBulkImport";
import Docs from "./pages/Docs";
import FAQ from "./pages/FAQ";

// Lazy-loaded routes (code-split - loaded on demand)
const Dashboard     = lazy(() => import("./pages/Dashboard"));
const MyCard        = lazy(() => import("./pages/MyCard"));
const Consent       = lazy(() => import("./pages/Consent"));
const Verify        = lazy(() => import("./pages/Verify"));
const Endorse       = lazy(() => import("./pages/Endorse"));
const Officers      = lazy(() => import("./pages/Officers"));
const Events        = lazy(() => import("./pages/Events"));
const CorrReport    = lazy(() => import("./pages/corruption/Report"));
const CorrTrack     = lazy(() => import("./pages/corruption/Track"));
const CorrWall      = lazy(() => import("./pages/corruption/Wall"));
const Legal         = lazy(() => import("./pages/staff/Legal"));
const Investigation = lazy(() => import("./pages/staff/Investigation"));
const Prosecution   = lazy(() => import("./pages/staff/Prosecution"));
const Court         = lazy(() => import("./pages/staff/Court"));
const Superadmin    = lazy(() => import("./pages/staff/Superadmin"));
const Admin         = lazy(() => import("./pages/Admin"));
const AdminOfficers = lazy(() => import("./pages/AdminOfficers"));
const AdminEvents   = lazy(() => import("./pages/AdminEvents"));
const AdminAlerts   = lazy(() => import("./pages/AdminAlerts"));
const AdminApprovals = lazy(() => import("./pages/AdminApprovals"));
const AdminAnalytics = lazy(() => import("./pages/AdminAnalytics"));
const ReviewQueue   = lazy(() => import("./pages/staff/ReviewQueue"));
const NotFound      = lazy(() => import("./pages/NotFound"));
const Notifications = lazy(() => import("./pages/Notifications"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ink-50">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-plu-yellow border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs text-ink-400 font-bold uppercase tracking-widest">Loading</p>
      </div>
    </div>
  );
}

function Protected({ children }: { children: React.ReactNode }) {
  const token = useAuth((s: any) => s.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  const [langChosen, setLangChosen] = useState<boolean>(
    () => !!localStorage.getItem(STORAGE_KEY)
  );

  if (!langChosen) {
    return <LanguagePicker onDone={() => setLangChosen(true)} />;
  }

  const showSplash = !sessionStorage.getItem("plu_splash_seen");

  if (showSplash) {
    return (
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <InstallPrompt />
        <Routes>
          <Route path="/admin/bulk-import" element={<AdminBulkImport />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/faq" element={<FAQ />} />
                <Route path="/canvassing" element={<Canvassing />} />
                <Route path="/rewards" element={<Rewards />} />
                <Route path="/stories" element={<Stories />} />
                <Route path="/field-ops" element={<FieldOps />} />
                <Route path="/bios" element={<PublicBios />} />
                <Route path="/press" element={<PressGallery />} />
                <Route path="/donations" element={<Donations />} />
                <Route path="/polls" element={<Polls />} />
                <Route path="/manifesto" element={<Manifesto />} />
                <Route path="/phone-bank" element={<PhoneBank />} />
                <Route path="/social" element={<Social />} />
                <Route path="/admin/photos" element={<AdminPhotos />} />
                <Route path="/elections" element={<Elections />} />
                <Route path="/admin/content-studio" element={<ContentStudio />} />
        <Route path="/policy-voting" element={<PolicyVoting />} />
        <Route path="/admin/points" element={<AdminPointsAward />} />
        <Route path="/e-ballot" element={<EBallot />} />
        <Route path="/delegates" element={<Delegates />} />
        <Route path="/sewa-selfie" element={<SewaSelfie />} />
        <Route path="/referral" element={<Referral />} />
        <Route path="/coi" element={<ConflictOfInterest />} />
        <Route path="/admin/retention" element={<RetentionDashboard />} />
        <Route path="/leaderboard" element={<LeaderboardShare />} />
        <Route path="/nominations" element={<Nominations />} />
        <Route path="/live-video" element={<LiveVideo />} />
        <Route path="/passkey" element={<Passkey />} />
<Route path="*" element={<Splash />} />
        </Routes>
      <CommandPalette />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <InstallPrompt />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Splash />} />
          <Route element={<Protected><Layout /></Protected>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/my-card" element={<MyCard />} />
            <Route path="/privacy/consent" element={<Consent />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/endorse" element={<Endorse />} />
            <Route path="/officers" element={<Officers />} />
            <Route path="/events" element={<Events />} />
            <Route path="/corruption/report" element={<CorrReport />} />
            <Route path="/corruption/track" element={<CorrTrack />} />
            <Route path="/corruption/wall" element={<CorrWall />} />
            <Route path="/staff/legal" element={<Legal />} />
            <Route path="/staff/investigation" element={<Investigation />} />
            <Route path="/staff/prosecution" element={<Prosecution />} />
            <Route path="/staff/court" element={<Court />} />
            <Route path="/staff/superadmin" element={<Superadmin />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/officers" element={<AdminOfficers />} />
            <Route path="/admin/events" element={<AdminEvents />} />
            <Route path="/admin/alerts" element={<AdminAlerts />} />
            <Route path="/admin/approvals" element={<AdminApprovals />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/review" element={<ReviewQueue />} />
            <Route path="/notifications" element={<Notifications />} />
          </Route>
          <Route path="/stats" element={<PublicStats />} />
                <Route path="/docs" element={<Docs />} />
        <Route path="/faq" element={<FAQ />} />
                <Route path="/canvassing" element={<Canvassing />} />
                <Route path="/rewards" element={<Rewards />} />
                <Route path="/stories" element={<Stories />} />
                <Route path="/field-ops" element={<FieldOps />} />
                <Route path="/bios" element={<PublicBios />} />
                <Route path="/press" element={<PressGallery />} />
                <Route path="/donations" element={<Donations />} />
                <Route path="/polls" element={<Polls />} />
                <Route path="/manifesto" element={<Manifesto />} />
                <Route path="/phone-bank" element={<PhoneBank />} />
                <Route path="/social" element={<Social />} />
                <Route path="/admin/photos" element={<AdminPhotos />} />
                <Route path="/elections" element={<Elections />} />
                <Route path="/admin/content-studio" element={<ContentStudio />} />
        <Route path="/policy-voting" element={<PolicyVoting />} />
        <Route path="/admin/points" element={<AdminPointsAward />} />
        <Route path="/e-ballot" element={<EBallot />} />
        <Route path="/delegates" element={<Delegates />} />
        <Route path="/sewa-selfie" element={<SewaSelfie />} />
        <Route path="/referral" element={<Referral />} />
        <Route path="/coi" element={<ConflictOfInterest />} />
        <Route path="/admin/retention" element={<RetentionDashboard />} />
        <Route path="/leaderboard" element={<LeaderboardShare />} />
        <Route path="/nominations" element={<Nominations />} />
        <Route path="/live-video" element={<LiveVideo />} />
        <Route path="/passkey" element={<Passkey />} />
<Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
