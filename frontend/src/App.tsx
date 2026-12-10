import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/AppShell";


// Lazy load pages
const Splash = lazy(() => import("./pages/Splash"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Verify = lazy(() => import("./pages/Verify"));
const Endorse = lazy(() => import("./pages/Endorse"));
const Events = lazy(() => import("./pages/Events"));
const MyCard = lazy(() => import("./pages/MyCard"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CorruptionReport = lazy(() => import("./pages/corruption/Report"));
const Officers = lazy(() => import("./pages/Officers"));
const Notifications = lazy(() => import("./pages/Notifications"));

const Loading = () => <div className="min-h-screen flex items-center justify-center text-text bg-bg">Loading...</div>;

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Splash />} />
          
          {/* Protected Routes (Assume <Protected> wraps AppShell or AppShell handles it) */}
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/endorse" element={<Endorse />} />
            <Route path="/events" element={<Events />} />
            <Route path="/my-card" element={<MyCard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/officers" element={<Officers />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/corruption/report" element={<CorruptionReport />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
