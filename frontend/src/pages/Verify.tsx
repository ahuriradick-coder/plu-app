import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, CheckCircle, XCircle, User, Shield, MapPin } from "lucide-react";
import { api , apiFetch} from "../lib/apiBase";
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

  useEffect(() => {
    const code = searchParams.get("code");
    if (code && !query) {
      setQuery(code.toUpperCase());
      setTimeout(() => { if (formRef.current) formRef.current.requestSubmit(); }, 100);
    }
  }, []);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setBusy(true); setResult(null); setErr("");
    try {
      const r = await apiFetch("/verify/" + query.toUpperCase().trim());
      const data = await r.json();
      if (!data.found) setErr("No member or officer found with that identifier.");
      else setResult(data);
    } catch {
      setErr("Could not connect. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md mx-auto animate-page-in">
      <PageHeader title="Verification" description="Enter a PC Number or PO Number to verify." />
      <form ref={formRef} onSubmit={search} className="flex flex-col sm:flex-row gap-3 mb-8">
        <Input value={query} onChange={e => setQuery(e.target.value)} placeholder="PC-100001 or PO-10001" className="flex-1 font-mono uppercase h-14" required />
        <Button type="submit" disabled={busy} loading={busy} className="h-14 px-8">
          {!busy && <Search className="w-5 h-5" />} Verify
        </Button>
      </form>

      {err && (
        <div className="p-4 bg-error/10 text-error border border-error/30 rounded-card text-sm flex items-center gap-3 animate-fade-in">
          <XCircle className="w-5 h-5 shrink-0" /> <span className="font-semibold">{err}</span>
        </div>
      )}

      {result && (
        <Card className="border-2 border-success/30 bg-success/5 animate-slide-up">
          <CardBody className="space-y-4">
            <div className="flex items-center gap-3 text-success font-extrabold text-xl border-b border-success/20 pb-4">
              <CheckCircle className="w-7 h-7" /> VERIFIED {result.type}
            </div>
            {result.member && (
              <div className="bg-surface rounded-card p-5 space-y-4 border border-success/20">
                <div className="flex items-start gap-4">
                  {result.member.photoPath ? (
                    <img src={"/api/uploads/photos/" + result.member.photoPath.replace(/^\/?uploads\/photos\//, "")} alt={result.member.name} className="w-20 h-20 rounded-full object-cover shrink-0 border-4 border-surface-alt" />
                  ) : (
                    <div className="w-20 h-20 bg-brand-yellow rounded-full flex items-center justify-center shrink-0">
                      <User className="w-10 h-10 text-black" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-text text-2xl truncate mb-1">{result.member.name}</p>
                    <p className="font-mono text-sm text-muted font-bold mb-2">{result.member.pcNumber}</p>
                    <Badge tone="success">{result.member.status}</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm pt-4 border-t border-border">
                  {result.member.role && <div><p className="text-subtle">Role</p><p className="font-bold text-text">{result.member.role}</p></div>}
                  {result.member.region && <div><p className="text-subtle">Region</p><p className="font-bold text-text">{result.member.region}</p></div>}
                  {result.member.location && <div><p className="text-subtle flex items-center gap-2"><MapPin className="w-3 h-3" /> Location</p><p className="font-bold text-text">{result.member.location}</p></div>}
                </div>
              </div>
            )}
            {result.officer && (
              <div className="bg-surface rounded-card p-5 space-y-3 border border-info/30">
                <div className="flex items-center gap-2 text-info font-bold text-sm"><Shield className="w-4 h-4" /> OFFICER</div>
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 bg-info/10 rounded-full flex items-center justify-center shrink-0"><Shield className="w-7 h-7 text-info" /></div>
                  <div><p className="font-extrabold text-text text-lg truncate">{result.officer.name}</p><p className="font-mono text-sm text-muted">{result.officer.poNumber}</p><p className="text-sm text-muted">{result.officer.role}</p></div>
                </div>
              </div>
            )}
            <Button variant="secondary" onClick={() => { setResult(null); setQuery(""); }} className="w-full">Verify Another</Button>
          </CardBody>
        </Card>
      )}
    </div>
  );
}




