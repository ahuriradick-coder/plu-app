import { useState } from "react";
import { api } from "../../lib/api";
import {
  Search, Loader2, AlertTriangle, CheckCircle, Clock, FileText,
  Shield, ChevronRight, ArrowLeft, Ban
} from "lucide-react";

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

function stageColor(stage: string): string {
  if (stage === "CLOSED") return "bg-emerald-100 text-emerald-700 border-emerald-300";
  if (stage === "REFERRED") return "bg-blue-100 text-blue-700 border-blue-300";
  if (stage === "INVESTIGATING") return "bg-amber-100 text-amber-700 border-amber-300";
  if (stage === "TRIAGED") return "bg-purple-100 text-purple-700 border-purple-300";
  return "bg-ink-100 text-ink-700 border-ink-300";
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
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="card p-5 bg-ink-900 text-white border-none">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Search className="w-6 h-6" /> Track Your Report
        </h1>
        <p className="text-sm text-ink-300 mt-1">
          Enter your tracking code to see the status of your corruption report.
        </p>
      </div>

      <form onSubmit={track} className="flex gap-2">
        <input
          value={code}
          onChange={e => setCode(e.target.value.toUpperCase())}
          placeholder="PLU-COR-XXXX-XXXX"
          className="input font-mono uppercase flex-1"
          required
          disabled={busy}
        />
        <button type="submit" disabled={busy} className="btn-primary px-6 flex items-center gap-2">
          {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          <span className="hidden sm:inline">{busy ? "Checking..." : "Check"}</span>
        </button>
      </form>

      {err && (
        <div className="p-4 bg-rose-50 text-rose-700 rounded-xl text-sm border border-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <span>{err}</span>
        </div>
      )}

      {data && (
        <>
          <div className="card p-6 space-y-4">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs text-ink-500 uppercase font-bold">Tracking Code</p>
                <p className="font-mono text-lg font-bold text-ink-900">{data.trackingCode}</p>
              </div>
              <div className={"px-3 py-1.5 rounded-full text-sm font-bold border " + stageColor(data.stage)}>
                {data.stage}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-ink-100">
              <div>
                <p className="text-xs text-ink-500 uppercase">Category</p>
                <p className="text-sm font-bold text-ink-900">{data.category?.replace(/_/g, " ") || "-"}</p>
              </div>
              {data.severity && (
                <div>
                  <p className="text-xs text-ink-500 uppercase">Severity</p>
                  <p className="text-sm font-bold text-ink-900">{data.severity}</p>
                </div>
              )}
              {data.location && (
                <div>
                  <p className="text-xs text-ink-500 uppercase">District</p>
                  <p className="text-sm font-bold text-ink-900">{data.location}</p>
                </div>
              )}
              {data.createdAt && (
                <div>
                  <p className="text-xs text-ink-500 uppercase">Submitted</p>
                  <p className="text-sm font-bold text-ink-900">{new Date(data.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
              )}
            </div>

            {data.evidenceCount > 0 && (
              <div className="flex items-center gap-2 text-sm text-ink-600 pt-2">
                <FileText className="w-4 h-4" />
                <span>{data.evidenceCount} evidence file{data.evidenceCount > 1 ? "s" : ""} attached</span>
              </div>
            )}

            {data.isAnonymous && (
              <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-2 rounded-lg">
                <Shield className="w-4 h-4" />
                <span>This report was submitted anonymously. Your identity was never recorded.</span>
              </div>
            )}
          </div>

          <div className="card p-6 space-y-3">
            <h2 className="font-bold text-ink-900">Progress</h2>
            <div className="space-y-0">
              {STAGES.map((s, i) => {
                const isCompleted = i <= currentStageIdx;
                const isCurrent = i === currentStageIdx;
                return (
                  <div key={s.value} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={"w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold " + (isCompleted ? "bg-plu-yellow text-ink-900" : "bg-ink-100 text-ink-400")}>
                        {isCompleted ? <CheckCircle className="w-4 h-4" /> : i + 1}
                      </div>
                      {i < STAGES.length - 1 && (
                        <div className={"w-0.5 h-10 " + (i < currentStageIdx ? "bg-plu-yellow" : "bg-ink-100")} />
                      )}
                    </div>
                    <div className="pb-3 flex-1">
                      <p className={"text-sm font-bold " + (isCurrent ? "text-ink-900" : isCompleted ? "text-ink-700" : "text-ink-400")}>
                        {s.label} {isCurrent && <span className="text-xs text-plu-red">(current)</span>}
                      </p>
                      <p className={"text-xs " + (isCompleted ? "text-ink-600" : "text-ink-400")}>{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {data.updates && data.updates.length > 0 && (
            <div className="card p-6 space-y-3">
              <h2 className="font-bold text-ink-900">Updates</h2>
              <div className="space-y-2">
                {data.updates.map((u: any, i: number) => (
                  <div key={i} className="flex gap-3 text-sm">
                    <Clock className="w-4 h-4 text-ink-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-ink-900">{u.message || u.note}</p>
                      <p className="text-xs text-ink-400">
                        {u.createdAt ? new Date(u.createdAt).toLocaleString("en-GB") : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <p className="font-bold mb-1 flex items-center gap-1">
              <Shield className="w-4 h-4" /> Your Privacy Is Protected
            </p>
            <ul className="text-xs space-y-1 list-disc pl-4">
              <li>This tracking view never exposes your identity, even if you submitted as named</li>
              <li>Only PLU investigators with proper authorization can see your report details</li>
              <li>All access to your report is logged for audit</li>
            </ul>
          </div>

          <div className="flex gap-2">
            <button onClick={reset} className="flex-1 py-2.5 border border-ink-200 rounded-xl text-sm font-bold hover:bg-ink-50">
              Track Another
            </button>
            <a href="/corruption/report" className="flex-1 py-2.5 bg-plu-red text-white rounded-xl text-sm font-bold text-center hover:bg-red-700">
              Report New Incident
            </a>
          </div>
        </>
      )}

      {!data && !busy && (
        <div className="card p-6 space-y-3">
          <h2 className="font-bold text-ink-900">How Tracking Works</h2>
          <div className="text-sm text-ink-600 space-y-2">
            <p>When you submit a report, you receive a unique tracking code (e.g., <span className="font-mono">PLU-COR-A3B7-K9M2</span>). Save it safely — it's the only way to check your report status.</p>
            <p>Reports pass through 5 stages:</p>
            <div className="space-y-1 pl-4">
              {STAGES.map((s, i) => (
                <div key={s.value} className="flex items-start gap-2 text-xs">
                  <span className="font-mono font-bold text-ink-400">{i + 1}.</span>
                  <span><strong>{s.label}</strong> — {s.desc}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <a href="/corruption/report" className="flex-1 flex items-center justify-center gap-1 py-2.5 bg-plu-red text-white rounded-xl text-sm font-bold hover:bg-red-700">
              Submit New Report <ChevronRight className="w-4 h-4" />
            </a>
            <a href="/corruption/wall" className="flex-1 flex items-center justify-center gap-1 py-2.5 border border-ink-200 rounded-xl text-sm font-bold hover:bg-ink-50">
              <ArrowLeft className="w-4 h-4" /> View Public Wall
            </a>
          </div>
        </div>
      )}
    </div>
  );
}