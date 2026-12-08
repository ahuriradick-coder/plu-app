import { useNavigate, useLocation } from "react-router-dom";
import { Home, AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-ink-50 flex items-center justify-center p-6">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-10 h-10 text-amber-600" />
        </div>
        <p className="text-6xl font-black text-ink-900 mb-2">404</p>
        <p className="text-lg font-bold text-ink-700 mb-1">Page not found</p>
        <p className="text-sm text-ink-400 mb-1">We couldn't find <span className="font-mono text-ink-700">{pathname}</span></p>
        <p className="text-xs text-ink-400 mb-6">Check the URL or go back home</p>
        <div className="flex gap-2 justify-center">
          <button onClick={() => navigate(-1)} className="px-4 py-2.5 bg-white border border-ink-200 rounded-xl text-sm font-bold text-ink-700 hover:bg-ink-50 active:scale-95 transition flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button onClick={() => navigate("/dashboard")} className="px-4 py-2.5 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold active:scale-95 transition flex items-center gap-1.5">
            <Home className="w-4 h-4" /> Home
          </button>
        </div>
      </div>
    </div>
  );
}