import { useNavigate } from "react-router-dom";

export function FAB() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/corruption/report")}
      className="fixed bottom-20 right-4 md:hidden z-40 w-14 h-14 rounded-full text-white shadow-lg active:scale-95 transition-transform animate-slide-up"
      style={{ background: "rgb(var(--brand))" }}
      aria-label="Quick report"
    >
      <span className="text-2xl">＋</span>
    </button>
  );
}