import { useNavigate } from "react-router-dom";
import { Feather } from "lucide-react";

export function FAB() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/corruption/report")}
      className="fixed bottom-20 right-4 lg:hidden z-40 w-14 h-14 rounded-full text-white shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center"
      style={{ background: "#1d9bf0" }}
      aria-label="Compose"
    >
      <Feather className="w-6 h-6" strokeWidth={2} />
    </button>
  );
}