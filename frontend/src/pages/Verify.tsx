import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Loader2, CheckCircle, XCircle, User, Shield, MapPin } from "lucide-react";
import { api } from "../lib/apiBase";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Verify() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(function() {
    const code = searchParams.get("code");
    if (code && !query) {
      setQuery(code.toUpperCase());
      setTimeout(function() {
        if (formRef.current) formRef.current.requestSubmit();
      }, 100);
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

  const statusTone = (s: string) => {
    if (s === "ACTIVE")    return "success" as const;
    if (s === "SUSPENDED") return "error"   as const;
    if (s === "TENTATIVE") return "warning" as const;
    return "neutral" as const;
  };

  return (
    <>
      <PageHeader
        title="Membership Verification"
        description="Enter a PC Number (cadres) or PO Number (officers) to verify."
      />

      <form ref={formRef} onSubmit={search} className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="PC-100001 or PO-10001"
          className="flex-1 h-11 px-3 rounded-control bg-surface border border-border text-text font-mono uppercase placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition"
          required
          autoFocus
          aria-label="PC or PO number"
        />
        <Button type="submit" disabled={busy} loading={busy}>
          {!busy && <Search className="w-4 h-4" />}
          {busy ? "Verifying..." : "Verify"}
        </Button>
      </form>

      {err && (
        <div role="alert" className="p-4 bg-error/10 text-error border border-error/30 rounded-card text-sm flex items-center gap-2 mb-6">
          <XCircle className="w-5 h-5 shrink-0" />
          <span>{err}</span>
        </div>
      )}

      {result && (
        <Card className="border-2 border-success/30 bg-success/5">
          <CardBody className="space-y-4">

            <div className="flex items-center gap-2 text-success font-bold text-lg">
              <CheckCircle className="w-6 h-6" />
              <span>VERIFIED {result.type}</span>
            </div>

            {result.member && (
              <div className="bg-surface rounded-card p-4 space-y-3 border border-success/30">
                <div className="flex items-start gap-3">
                  {result.member.photoPath ? (
                    <img
                      src={"/api/uploads/photos/" + result.member.photoPath.replace(/^\/?uploads\/photos\//, "")}
                      alt={result.member.name}
                      className="w-16 h-16 rounded-full object-cover shrink-0"
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  ) : (
                    <div className="w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                      <User className="w-8 h-8 text-brand-black" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-text text-lg truncate">{result.member.name}</p>
                    <p className="font-mono text-sm text-muted">{result.member.pcNumber}</p>
                    <div className="mt-1">
                      <Badge tone={statusTone(result.member.status)}>{result.member.status}</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-border">
                  {result.member.role && (
                    <div><span className="text-subtle">Role</span><p className="font-bold text-text">{result.member.role}</p></div>
                  )}
                  {result.member.pathway && (
                    <div><span className="text-subtle">Pathway</span><p className="font-bold text-text">{result.member.pathway}</p></div>
                  )}
                  {result.member.region && (
                    <div><span className="text-subtle">Region</span><p className="font-bold text-text">{result.member.region}</p></div>
                  )}
                  {result.member.location && (
                    <div>
                      <span className="text-subtle flex items-center gap-1"><MapPin className="w-3 h-3" /> Location</span>
                      <p className="font-bold text-text">{result.member.location}</p>
                    </div>
                  )}
                  {result.member.subCounty && (
                    <div><span className="text-subtle">Sub-county</span><p className="font-bold text-text">{result.member.subCounty}</p></div>
                  )}
                  {result.member.createdAt && (
                    <div>
                      <span className="text-subtle">Member since</span>
                      <p className="font-bold text-text">
                        {new Date(result.member.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {result.officer && (
              <div className="bg-surface rounded-card p-4 space-y-3 border border-info/30">
                <div className="flex items-center gap-2 text-info font-bold text-sm">
                  <Shield className="w-4 h-4" /> PATRIOTIC OFFICER
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-info/10 rounded-full flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6 text-info" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-text truncate">{result.officer.name}</p>
                    <p className="font-mono text-sm text-muted">{result.officer.poNumber}</p>
                    <p className="text-sm text-muted mt-0.5">{result.officer.role}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs pt-3 border-t border-border">
                  {result.officer.region && (
                    <div><span className="text-subtle">Region</span><p className="font-bold text-text">{result.officer.region}</p></div>
                  )}
                  {result.officer.location && (
                    <div><span className="text-subtle">Location</span><p className="font-bold text-text">{result.officer.location}</p></div>
                  )}
                </div>
              </div>
            )}

            <Button variant="secondary" onClick={reset} className="w-full">
              Verify another
            </Button>
          </CardBody>
        </Card>
      )}
    </>
  );
}
