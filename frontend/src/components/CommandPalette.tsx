import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { Search, Users, Shield, Calendar, FileText, Loader2, ArrowRight } from "lucide-react";

interface SearchResult {
  type: string;
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

const TYPE_ICONS: { [k: string]: any } = {
  member: Users,
  officer: Shield,
  event: Calendar,
  report: FileText,
};

const TYPE_COLORS: { [k: string]: string } = {
  member: "bg-blue-100 text-blue-700",
  officer: "bg-purple-100 text-purple-700",
  event: "bg-emerald-100 text-emerald-700",
  report: "bg-rose-100 text-rose-700",
};

export default function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl+K to open, Escape to close
  useEffect(function() {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return function() { document.removeEventListener("keydown", onKey); };
  }, []);

  // Focus input when opened
  useEffect(function() {
    if (open && inputRef.current) {
      setTimeout(function() { inputRef.current?.focus(); }, 50);
    } else {
      setQuery("");
      setResults([]);
      setSelectedIdx(0);
    }
  }, [open]);

  // Debounced search
  useEffect(function() {
    if (!query || query.length < 2) { setResults([]); return; }
    setLoading(true);
    const timer = setTimeout(function() {
      fetch(api("/search?q=" + encodeURIComponent(query) + "&limit=5"))
        .then(function(r) { return r.ok ? r.json() : { results: [] }; })
        .then(function(d) { setResults(d.results || []); setSelectedIdx(0); })
        .catch(function() { setResults([]); })
        .finally(function() { setLoading(false); });
    }, 200);
    return function() { clearTimeout(timer); };
  }, [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx(function(i) { return Math.min(i + 1, results.length - 1); });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx(function(i) { return Math.max(i - 1, 0); });
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = results[selectedIdx];
      if (r) {
        navigate(r.href);
        setOpen(false);
      }
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4" onClick={function() { setOpen(false); }}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden" onClick={function(e) { e.stopPropagation(); }}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-ink-100">
          <Search className="w-5 h-5 text-ink-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search members, officers, events, reports..."
            className="flex-1 outline-none text-ink-900 placeholder:text-ink-400"
            value={query}
            onChange={function(e) { setQuery(e.target.value); }}
            onKeyDown={handleKeyDown}
          />
          <kbd className="text-[10px] bg-ink-100 text-ink-500 px-2 py-1 rounded font-mono">ESC</kbd>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {loading && (
            <div className="p-8 text-center text-ink-400 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" /> Searching...
            </div>
          )}

          {!loading && query.length < 2 && (
            <div className="p-6 text-center text-ink-400 text-sm">
              Type at least 2 characters to search
            </div>
          )}

          {!loading && query.length >= 2 && results.length === 0 && (
            <div className="p-6 text-center text-ink-400 text-sm">
              No results for "{query}"
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="py-2">
              {results.map(function(r, i) {
                const Icon = TYPE_ICONS[r.type] || Search;
                const color = TYPE_COLORS[r.type] || "bg-ink-100 text-ink-700";
                return (
                  <button
                    key={r.type + r.id}
                    onClick={function() { navigate(r.href); setOpen(false); }}
                    className={"w-full px-4 py-2.5 flex items-center gap-3 text-left transition " + (i === selectedIdx ? "bg-plu-yellow/20" : "hover:bg-ink-50")}
                  >
                    <div className={"w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 " + color}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-ink-900 text-sm truncate">{r.title}</p>
                      <p className="text-xs text-ink-500 truncate">{r.subtitle}</p>
                    </div>
                    <span className={"text-[10px] font-bold uppercase px-2 py-0.5 rounded " + color}>{r.type}</span>
                    <ArrowRight className="w-4 h-4 text-ink-400 flex-shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-ink-50 border-t border-ink-100 px-4 py-2 flex items-center justify-between text-[10px] text-ink-500">
          <div className="flex gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span>Ctrl+K anytime</span>
        </div>
      </div>
    </div>
  );
}