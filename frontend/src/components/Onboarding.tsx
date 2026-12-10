import { useState } from "react";

const SLIDES = [
  { icon: "🏛️", title: "Welcome to PLU",  text: "The official Patriotic League of Uganda app." },
  { icon: "🔍", title: "Verify anyone",    text: "Enter any PC/PO number to verify membership." },
  { icon: "📝", title: "Report corruption", text: "File a confidential report — with tracking." },
];

export function Onboarding() {
  const [show, setShow] = useState(!localStorage.getItem("onboarding_done"));
  const [idx, setIdx] = useState(0);

  if (!show) return null;

  const next = () => {
    if (idx < SLIDES.length - 1) setIdx(idx + 1);
    else {
      localStorage.setItem("onboarding_done", "1");
      setShow(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-sm w-full text-center animate-slide-up">
        <div className="text-6xl mb-4">{SLIDES[idx].icon}</div>
        <h2 className="text-2xl font-bold mb-2">{SLIDES[idx].title}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{SLIDES[idx].text}</p>
        <div className="flex justify-center gap-2 mb-6">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === idx ? "w-6 bg-brand-600" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
        <button onClick={next} className="btn-primary w-full">
          {idx === SLIDES.length - 1 ? "Get started" : "Next"}
        </button>
      </div>
    </div>
  );
}