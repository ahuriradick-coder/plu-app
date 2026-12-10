import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Loader2, CheckCircle, XCircle, User, Shield, MapPin } from "lucide-react";
import { api } from "../lib/apiBase";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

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
    if (!query.trim()) return;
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

  return (
    <div className="max-w-2xl mx-auto animate-page-in">
      <PageHeader
        title="Verification"
        description="Enter a PC Number (cadres) or PO Number (officers) to verify."
      />

      <form ref={formRef} onSubmit={search} className="flex flex-col sm:flex-row gap-3 mb-8">
        <Input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="PC-100001 or PO-10001"
          className="flex-1 font-mono uppercase text-lg h-14"
          required
        />
        <Button type="submit" disabled={busy} loading={busy} className="h-14 px-8 text-lg">
          {!busy && <Search className="w-5 h-5" />} Verify
        </Button>
      </form>

      {err && (
        <div role="alert" className="p-4 bg-error/10 text-error border border-error/30 rounded-card text-sm flex items-center gap-3 animate-fade-in">
          <XCircle className="w-5 h-5 shrink-0" /> <span className="font-semibold">{err}</span>
        </div>
      )}

      {result && (
        <Card className="border-2 border-success/30 bg-success/5 animate-slide-up">
          <CardBody className="space-y-6 p-6">
            <div className="flex items-center gap-3 text-success font-extrabold text-xl border-b border-success/20 pb-4">
              <CheckCircle className="w-8 h-8" />
              <span>VERIFIED {result.type}</span>
            </div>

            {result.member && (
              <div className="bg-surface rounded-card p-5 space-y-4 border border-success/20 shadow-sm">
                <div className="flex items-start gap-4">
                  {result.member.photoPath ? (
                    <img src={"/api/uploads/photos/" + result.member.photoPath.replace(/^\/?uploads\/photos\//, "")} alt={result.member.name} className="w-20 h-20 rounded-full object-cover shrink-0 border-4 border-surface-alt shadow-sm" />
                  ) : (
                    <div className="w-20 h-20 bg-brand-yellow rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <User className="w-10 h-10 text-brand-black" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-text text-2xl truncate mb-1">{result.member.name}</p>
                    <p className="font-mono text-sm text-muted font-bold mb-2">{result.member.pcNumber}</p>
                    <Badge tone="success">{result.member.status}</Badge>
                  </div>
                </div>
              </div>
            )}

            <Button variant="secondary" onClick={() => { setResult(null); setQuery(""); }} className="w-full h-12 text-base mt-2">
              Verify Another
            </Button>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
