import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, STORAGE_KEY } from "../i18n/languages";
import { Globe, Check } from "lucide-react";

export default function LanguageSwitcher({ variant = "icon" }: { variant?: "icon" | "full" }) {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];

  function pick(code: string) {
    i18n.changeLanguage(code);
    localStorage.setItem(STORAGE_KEY, code);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Change language"
        className={
          variant === "icon"
            ? "p-2 rounded-full bg-white/5 text-white hover:bg-white/10 transition active:scale-95"
            : "flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition"
        }
      >
        <Globe className="w-4 h-4" />
        {variant === "full" && (
          <span className="text-xs font-bold uppercase tracking-wider">{current.native}</span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-64 z-50 bg-ink-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
            <div className="px-4 py-3 border-b border-white/10">
              <p className="text-[10px] font-black text-plu-yellow uppercase tracking-widest">Language</p>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {LANGUAGES.map(l => (
                <button
                  key={l.code}
                  onClick={() => pick(l.code)}
                  disabled={!l.complete}
                  className={
                    "w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left transition " +
                    (l.complete ? "hover:bg-white/10" : "opacity-40 cursor-not-allowed")
                  }
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{l.native}</p>
                    {l.native !== l.name && <p className="text-[10px] text-white/40 truncate">{l.name}</p>}
                  </div>
                  {i18n.language === l.code && <Check className="w-4 h-4 text-plu-yellow" />}
                  {!l.complete && (
                    <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/40 font-bold uppercase">
                      Soon
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
