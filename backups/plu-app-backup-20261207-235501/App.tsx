import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useAuth } from "./lib/auth";
import Layout from "./components/Layout";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Verify from "./pages/Verify";
import Endorse from "./pages/Endorse";
import Officers from "./pages/Officers";
import Events from "./pages/Events";
import CorrReport from "./pages/corruption/Report";
import CorrTrack from "./pages/corruption/Track";
import CorrWall from "./pages/corruption/Wall";
import Legal from "./pages/staff/Legal";
import Investigation from "./pages/staff/Investigation";
import Prosecution from "./pages/staff/Prosecution";
import Court from "./pages/staff/Court";
import Superadmin from "./pages/staff/Superadmin";
import Admin from "./pages/Admin";
import Notifications from "./pages/Notifications";

function Protected({ children }: { children: React.ReactNode }) {
  const token = useAuth((s: any) => s.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  const showSplash = !sessionStorage.getItem("plu_splash_seen");

  if (showSplash) {
    return (
      <BrowserRouter>
        <Toaster position="top-center" richColors />
        <Routes>
          <Route path="*" element={<Splash />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Protected><Layout /></Protected>}>
          <Route path="/dashboard" element={<Dashboard />} />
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
          <Route path="/notifications" element={<Notifications />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
