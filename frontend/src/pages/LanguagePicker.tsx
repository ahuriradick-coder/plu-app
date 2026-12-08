import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, STORAGE_KEY } from "../i18n/languages";
import { Globe, Search, Check, ChevronRight } from "lucide-react";

export default function LanguagePicker({ onDone }: { onDone: () => void }) {
  const { i18n } = useTranslation();
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string>(i18n.language || "en");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return LANGUAGES;
    return LANGUAGES.filter(
      l =>
        l.name.toLowerCase().includes(s) ||
        l.native.toLowerCase().includes(s) ||
        l.region.toLowerCase().includes(s) ||
        l.code.toLowerCase().includes(s)
    );
  }, [q]);

  function choose(code: string, complete: boolean) {
    setSelected(code);
    if (!complete) return; // show "coming soon" — don't switch yet
    i18n.changeLanguage(code);
    localStorage.setItem(STORAGE_KEY, code);
    onDone();
  }

  return (
    <div className="fixed inset-0 z-[100] bg-ink-900 text-white overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 bg-ink-900/95 backdrop-blur border-b border-white/10 px-5 py-4 z-10">
        <div className="max-w-xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-plu-yellow/15 flex items-center justify-center">
            <Globe className="w-5 h-5 text-plu-yellow" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight">Choose your language</h1>
            <p className="text-[11px] text-white/50">Londa olulimi · Chagua lugha · Select language</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto px-5 pt-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search language / Noonya / Tafuta…"
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-plu-yellow text-sm"
          />
        </div>
      </div>

      {/* List */}
      <div className="max-w-xl mx-auto px-5 py-4 space-y-2 pb-24">
        {filtered.map(l => {
          const isSel = selected === l.code;
          return (
            <button
              key={l.code}
              onClick={() => choose(l.code, l.complete)}
              className={
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition text-left " +
                (isSel
                  ? "bg-plu-yellow/15 border-plu-yellow/50"
                  : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20")
              }
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm text-white truncate">{l.native}</p>
                  {l.complete ? (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold uppercase tracking-wider">
                      Ready
                    </span>
                  ) : (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/40 font-bold uppercase tracking-wider">
                      Soon
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-white/40 truncate">
                  {l.native !== l.name ? l.name + " . " : ""}{l.region}
                </p>
              </div>
              {isSel && l.complete ? (
                <Check className="w-5 h-5 text-plu-yellow flex-shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-white/30 flex-shrink-0" />
              )}
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-white/40 text-sm">No language matches "{q}"</div>
        )}
      </div>

      {/* Sticky footer confirm */}
      <div className="fixed bottom-0 left-0 right-0 bg-ink-900/95 backdrop-blur border-t border-white/10 px-5 py-3">
        <div className="max-w-xl mx-auto">
          <button
            onClick={() => {
              const lang = LANGUAGES.find(l => l.code === selected);
              if (lang?.complete) {
                i18n.changeLanguage(selected);
                localStorage.setItem(STORAGE_KEY, selected);
                onDone();
              }
            }}
            disabled={!LANGUAGES.find(l => l.code === selected)?.complete}
            className="w-full py-3.5 rounded-xl bg-plu-yellow text-ink-900 font-black text-sm uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition"
          >
            Continue · Weeyongere · Endelea
          </button>
        </div>
      </div>
    </div>
  );
}
