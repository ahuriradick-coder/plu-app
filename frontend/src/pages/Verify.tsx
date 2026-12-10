import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Loader2, CheckCircle, XCircle, User, Shield, MapPin } from "lucide-react";
import { api } from "../lib/apiBase";

export default function Verify() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");
  const [searchParams] = useSearchParams();
  useEffect(function() {
    const code = searchParams.get("code");
    if (code && !query) {
      setQuery(code.toUpperCase());
      const form = document.querySelector("form");
      if (form) setTimeout(function() { (form as HTMLFormElement).requestSubmit(); }, 100);
    }
  }, []);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setResult(null); setErr("");
    try {
      const r = await fetch(api("/verify/" + query.toUpperCase().trim()));
      const data = await r.json();
      if (!data.found) {
        setErr("No member or officer found with that identifier.");
      } else {
        setResult(data);
      }
    } catch {
      setErr("Could not connect. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setQuery("");
    setResult(null);
    setErr("");
  }

  const statusColor = (s: string) => {
    if (s === "ACTIVE") return "bg-emerald-100 text-emerald-700";
    if (s === "SUSPENDED") return "bg-rose-100 text-rose-700";
    if (s === "TENTATIVE") return "bg-amber-100 text-amber-700";
    return "bg-ink-100 text-ink-700";
  };

  return (
    <div className="space-y-4">
      <div className="card p-5 bg-plu-yellow border-none">
        <h1 className="text-xl font-bold text-ink-900">Membership Verification</h1>
        <p className="text-sm text-ink-700 mt-1">Enter a PC Number (cadres) or PO Number (officers).</p>
      </div>

      <form onSubmit={search} className="flex gap-2">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="PC-100001 or PO-10001"
          className="input flex-1 font-mono uppercase"
          required
          autoFocus
        />
        <button type="submit" disabled={busy} className="btn-primary px-6 flex items-center gap-2">
          {busy ? <Loader2 className="animate-spin w-5 h-5" /> : <Search className="w-5 h-5" />}
          <span className="hidden sm:inline">{busy ? "Verifying..." : "Verify"}</span>
        </button>
      </form>

      {err && (
        <div className="p-4 bg-rose-50 text-rose-700 rounded-xl text-sm border border-rose-200 flex items-center gap-2">
          <XCircle className="w-5 h-5 flex-shrink-0" />
          <span>{err}</span>
        </div>
      )}

      {result && (
        <div className="card p-6 border-2 border-emerald-300 bg-emerald-50/30 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-lg">
            <CheckCircle className="w-7 h-7" />
            <span>VERIFIED {result.type}</span>
          </div>

          {result.member && (
            <div className="bg-white rounded-xl p-4 space-y-3 border border-emerald-200">
              <div className="flex items-start gap-3">
                {result.member.photoPath ? (
                  <img
                    src={"/api/uploads/photos/" + result.member.photoPath.replace(/^\/?uploads\/photos\//, "")}
                    alt={result.member.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                    onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                ) : (
                  <div className="w-16 h-16 bg-plu-yellow rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-ink-900" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-ink-900 text-lg truncate">{result.member.name}</p>
                  <p className="font-mono text-sm text-ink-600">{result.member.pcNumber}</p>
                  <span className={"inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-bold " + statusColor(result.member.status)}>
                    {result.member.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-ink-100">
                {result.member.role && (
                  <div><span className="text-ink-500">Role</span><p className="font-bold text-ink-900">{result.member.role}</p></div>
                )}
                {result.member.pathway && (
                  <div><span className="text-ink-500">Pathway</span><p className="font-bold text-ink-900">{result.member.pathway}</p></div>
                )}
                {result.member.region && (
                  <div><span className="text-ink-500">Region</span><p className="font-bold text-ink-900">{result.member.region}</p></div>
                )}
                {result.member.location && (
                  <div><span className="text-ink-500 flex items-center gap-1"><MapPin className="w-3 h-3" />Location</span><p className="font-bold text-ink-900">{result.member.location}</p></div>
                )}
                {result.member.subCounty && (
                  <div><span className="text-ink-500">Sub-county</span><p className="font-bold text-ink-900">{result.member.subCounty}</p></div>
                )}
                {result.member.createdAt && (
                  <div><span className="text-ink-500">Member since</span><p className="font-bold text-ink-900">{new Date(result.member.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p></div>
                )}
              </div>
            </div>
          )}

          {result.officer && (
            <div className="bg-white rounded-xl p-4 space-y-3 border border-blue-200">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                <Shield className="w-4 h-4" /> PATRIOTIC OFFICER
              </div>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-ink-900 truncate">{result.officer.name}</p>
                  <p className="font-mono text-sm text-ink-600">{result.officer.poNumber}</p>
                  <p className="text-sm text-ink-700 mt-0.5">{result.officer.role}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-ink-100">
                {result.officer.region && (
                  <div><span className="text-ink-500">Region</span><p className="font-bold text-ink-900">{result.officer.region}</p></div>
                )}
                {result.officer.location && (
                  <div><span className="text-ink-500">Location</span><p className="font-bold text-ink-900">{result.officer.location}</p></div>
                )}
              </div>
            </div>
          )}

          <button onClick={reset} className="w-full py-2.5 bg-ink-900 text-white font-bold rounded-xl hover:bg-ink-800 transition">
            Verify another
          </button>
        </div>
      )}
    </div>
  );
}