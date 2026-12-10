import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { useAuth } from "./lib/auth";

const Splash = lazy(() => import("./pages/Splash"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Verify = lazy(() => import("./pages/Verify"));
const MyCard = lazy(() => import("./pages/MyCard"));
const Endorse = lazy(() => import("./pages/Endorse"));
const Events = lazy(() => import("./pages/Events"));
const Notifications = lazy(() => import("./pages/Notifications"));
const Officers = lazy(() => import("./pages/Officers"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));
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
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Splash />} />
          <Route element={<Protected><AppShell /></Protected>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/my-card" element={<MyCard />} />
            <Route path="/endorse" element={<Endorse />} />
            <Route path="/events" element={<Events />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/officers" element={<Officers />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/corruption/report" element={<CorrReport />} />
            <Route path="/corruption/track" element={<CorrTrack />} />
            <Route path="/corruption/wall" element={<CorrWall />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
