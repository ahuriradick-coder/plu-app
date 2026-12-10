import { useState } from "react";
import { api } from "../../lib/api";
import {
  Search, Loader2, AlertTriangle, CheckCircle, Clock, FileText,
  Shield, ChevronRight, ArrowLeft
} from "lucide-react";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardBody } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

const STAGES = [
  { value: "RECEIVED",     label: "Received",     desc: "Your report has been logged securely." },
  { value: "TRIAGED",      label: "Triaged",      desc: "A reviewer has assessed priority and assigned an investigator." },
  { value: "INVESTIGATING",label: "Investigating",desc: "Evidence is being gathered and witnesses are being contacted." },
  { value: "REFERRED",     label: "Referred",     desc: "Case has been referred to police, DPP, or IGG for formal action." },
  { value: "CLOSED",       label: "Closed",       desc: "Investigation concluded. See outcome notes below." },
];

function stageIndex(stage: string): number {
  const i = STAGES.findIndex(s => s.value === stage);
  return i < 0 ? 0 : i;
}

function stageTone(stage: string) {
  if (stage === "CLOSED")        return "success" as const;
  if (stage === "REFERRED")      return "info"    as const;
  if (stage === "INVESTIGATING") return "warning" as const;
  if (stage === "TRIAGED")       return "accent"  as const;
  return "neutral" as const;
}

export default function CorrTrack() {
  const [code, setCode] = useState("");
  const [data, setData] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function track(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    setData(null);
    setErr("");
    try {
      const res = await api.get("/corruption/track/" + code.trim().toUpperCase());
      if (!res.data || !res.data.trackingCode) {
        setErr("No report found with that tracking code. Double-check the code and try again.");
      } else {
        setData(res.data);
      }
    } catch (ex: any) {
      if (ex.response?.status === 404) {
        setErr("No report found with that tracking code.");
      } else {
        setErr("Could not check status. Check your connection and try again.");
      }
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setCode("");
    setData(null);
    setErr("");
  }

  const currentStageIdx = data ? stageIndex(data.stage) : -1;

  return (
    <>
      <PageHeader
        title="Track Your Report"
        description="Enter your tracking code to see the status of your corruption report."
      />

      <div className="max-w-3xl mx-auto space-y-4">

        <form onSubmit={track} className="flex flex-col sm:flex-row gap-2">
          <input
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase())}
            placeholder="PLU-COR-XXXX-XXXX"
            className="flex-1 h-11 px-3 bg-surface border border-border rounded-control text-text font-mono uppercase placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            required
            disabled={busy}
            aria-label="Tracking code"
          />
          <Button type="submit" disabled={busy} loading={busy}>
            {!busy && <Search className="w-4 h-4" />}
            {busy ? "Checking..." : "Check"}
          </Button>
        </form>

        {err && (
          <div role="alert" className="p-4 bg-error/10 text-error rounded-card text-sm border border-error/30 flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{err}</span>
          </div>
        )}

        {data && (
          <>
            <Card>
              <CardBody className="space-y-4">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-xs text-subtle uppercase font-bold">Tracking Code</p>
                    <p className="font-mono text-lg font-bold text-text">{data.trackingCode}</p>
                  </div>
                  <Badge tone={stageTone(data.stage)}>{data.stage}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-border">
                  <div>
                    <p className="text-xs text-subtle uppercase">Category</p>
                    <p className="text-sm font-bold text-text">{data.category?.replace(/_/g, " ") || "-"}</p>
                  </div>
                  {data.severity && (
                    <div>
                      <p className="text-xs text-subtle uppercase">Severity</p>
                      <p className="text-sm font-bold text-text">{data.severity}</p>
                    </div>
                  )}
                  {data.location && (
                    <div>
                      <p className="text-xs text-subtle uppercase">District</p>
                      <p className="text-sm font-bold text-text">{data.location}</p>
                    </div>
                  )}
                  {data.createdAt && (
                    <div>
                      <p className="text-xs text-subtle uppercase">Submitted</p>
                      <p className="text-sm font-bold text-text">{new Date(data.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                    </div>
                  )}
                </div>

                {data.evidenceCount > 0 && (
                  <div className="flex items-center gap-2 text-sm text-muted pt-2">
                    <FileText className="w-4 h-4" />
                    <span>{data.evidenceCount} evidence file{data.evidenceCount > 1 ? "s" : ""} attached</span>
                  </div>
                )}

                {data.isAnonymous && (
                  <div className="flex items-center gap-2 text-xs text-success bg-success/10 p-2 rounded-card">
                    <Shield className="w-4 h-4" />
                    <span>This report was submitted anonymously. Your identity was never recorded.</span>
                  </div>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardBody className="space-y-3">
                <h2 className="font-bold text-text">Progress</h2>
                <div className="space-y-0">
                  {STAGES.map((s, i) => {
                    const isCompleted = i <= currentStageIdx;
                    const isCurrent = i === currentStageIdx;
                    return (
                      <div key={s.value} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={"w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold " + (isCompleted ? "bg-accent text-white" : "bg-surface-alt text-subtle")}>
                            {isCompleted ? <CheckCircle className="w-4 h-4" /> : i + 1}
                          </div>
                          {i < STAGES.length - 1 && (
                            <div className={"w-0.5 h-10 " + (i < currentStageIdx ? "bg-accent" : "bg-surface-alt")} />
                          )}
                        </div>
                        <div className="pb-3 flex-1">
                          <p className={"text-sm font-bold " + (isCurrent ? "text-text" : isCompleted ? "text-text" : "text-subtle")}>
                            {s.label} {isCurrent && <span className="text-xs text-error">(current)</span>}
                          </p>
                          <p className={"text-xs " + (isCompleted ? "text-muted" : "text-subtle")}>{s.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardBody>
            </Card>

            {data.updates && data.updates.length > 0 && (
              <Card>
                <CardBody className="space-y-3">
                  <h2 className="font-bold text-text">Updates</h2>
                  <div className="space-y-2">
                    {data.updates.map((u: any, i: number) => (
                      <div key={i} className="flex gap-3 text-sm">
                        <Clock className="w-4 h-4 text-subtle shrink-0 mt-1" />
                        <div>
                          <p className="text-text">{u.message || u.note}</p>
                          <p className="text-xs text-subtle">
                            {u.createdAt ? new Date(u.createdAt).toLocaleString("en-GB") : ""}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            )}

            <Card className="bg-info/5 border-info/30">
              <CardBody>
                <p className="font-bold mb-1 flex items-center gap-1 text-info text-sm">
                  <Shield className="w-4 h-4" /> Your Privacy Is Protected
                </p>
                <ul className="text-xs text-muted space-y-1 list-disc pl-4">
                  <li>This tracking view never exposes your identity, even if you submitted as named</li>
                  <li>Only PLU investigators with proper authorization can see your report details</li>
                  <li>All access to your report is logged for audit</li>
                </ul>
              </CardBody>
            </Card>

            <div className="flex gap-2">
              <Button variant="secondary" onClick={reset} className="flex-1">
                Track Another
              </Button>
              <a href="/corruption/report" className="flex-1 py-2.5 bg-error text-white rounded-control text-sm font-bold text-center hover:opacity-90">
                Report New Incident
              </a>
            </div>
          </>
        )}

        {!data && !busy && (
          <Card>
            <CardBody className="space-y-3">
              <h2 className="font-bold text-text">How Tracking Works</h2>
              <div className="text-sm text-muted space-y-2">
                <p>When you submit a report, you receive a unique tracking code (e.g., <span className="font-mono text-text">PLU-COR-A3B7-K9M2</span>). Save it safely — it's the only way to check your report status.</p>
                <p>Reports pass through 5 stages:</p>
                <div className="space-y-1 pl-4">
                  {STAGES.map((s, i) => (
                    <div key={s.value} className="flex items-start gap-2 text-xs">
                      <span className="font-mono font-bold text-subtle">{i + 1}.</span>
                      <span><strong className="text-text">{s.label}</strong> — {s.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <a href="/corruption/report" className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-error text-white rounded-control text-sm font-bold hover:opacity-90">
                  Submit New Report <ChevronRight className="w-4 h-4" />
                </a>
                <a href="/corruption/wall" className="flex-1 flex items-center justify-center gap-1 py-2.5 border border-border rounded-control text-sm font-bold text-text hover:bg-surface-alt">
                  <ArrowLeft className="w-4 h-4" /> View Public Wall
                </a>
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </>
  );
}
