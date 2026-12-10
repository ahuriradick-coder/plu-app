import { useState } from "react";
import { api } from "../../lib/api";
import {
  AlertTriangle, Loader2, CheckCircle, Copy, Shield, ChevronRight, ChevronLeft,
  Upload, FileText, X, Lock, Eye, Info
} from "lucide-react";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

const CATEGORIES = [
  { value: "BRIBERY", label: "Bribery / Kickbacks" },
  { value: "NEPOTISM", label: "Nepotism / Favouritism" },
  { value: "EMBEZZLEMENT", label: "Embezzlement of Funds" },
  { value: "ABUSE_OF_OFFICE", label: "Abuse of Office" },
  { value: "PROCUREMENT_FRAUD", label: "Procurement Fraud" },
  { value: "EXTORTION", label: "Extortion" },
  { value: "SEXUAL_HARASSMENT", label: "Sexual Harassment" },
  { value: "ELECTORAL_FRAUD", label: "Electoral Fraud" },
  { value: "OTHER", label: "Other" },
];

const SEVERITIES = [
  { value: "LOW", label: "Low - Minor issue" },
  { value: "MEDIUM", label: "Medium - Affects several people" },
  { value: "HIGH", label: "High - Significant financial/personal harm" },
  { value: "CRITICAL", label: "Critical - Urgent, high public interest" },
];

const DISTRICTS = [
  "Abim","Adjumani","Agago","Alebtong","Amolatar","Amudat","Amuria","Amuru","Apac","Arua","Arua City","Budaka","Bududa","Bugiri","Bugweri","Buhweju","Buikwe","Bukedea","Bukomansimbi","Bukwo","Bulambuli","Buliisa","Bundibugyo","Bunyangabu","Bushenyi","Busia","Butaleja","Butambala","Butebo","Buvuma","Buyende","Dokolo","Fort Portal City","Gomba","Gulu","Gulu City","Hoima","Hoima City","Ibanda","Iganga","Isingiro","Jinja","Jinja City","Kaabong","Kabale","Kabarole","Kaberamaido","Kagadi","Kakumiro","Kalaki","Kalangala","Kaliro","Kalungu","Kampala","Kamuli","Kamwenge","Kanungu","Kapelebyong","Karenga","Kasanda","Kasese","Katakwi","Kayunga","Kazo","Kibaale","Kiboga","Kibuku","Kikuube","Kiruhura","Kiryandongo","Kisoro","Kitagwenda","Kitgum","Koboko","Kole","Kotido","Kumi","Kwania","Kween","Kyankwanzi","Kyegegwa","Kyenjojo","Kyotera","Lamwo","Lira","Lira City","Luuka","Luwero","Lwengo","Lyantonde","Madi-Okollo","Manafwa","Maracha","Masaka","Masaka City","Masindi","Masindi City","Mayuge","Mbale","Mbale City","Mbarara","Mbarara City","Mitooma","Mityana","Moroto","Moyo","Mpigi","Mubende","Mubende City","Mukono","Nabilatuk","Nakapiripirit","Nakaseke","Nakasongola","Namayingo","Namisindwa","Namutumba","Napak","Nebbi","Ngora","Ntoroko","Ntungamo","Nwoya","Obongi","Omoro","Otuke","Oyam","Pader","Pakwach","Pallisa","Rakai","Rubanda","Rubirizi","Rukiga","Rukungiri","Rwampara","Sembabule","Serere","Sheema","Sironko","Soroti","Soroti City","Ssembabule","Terego","Tororo","Tororo City","Wakiso","Yumbe","Zombo"
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

export default function CorrReport() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    category: "",
    severity: "MEDIUM",
    description: "",
    location: "",
    region: "",
    budgetReference: "",
    isAnonymous: true,
    reporterName: "",
    reporterPhone: "",
    reporterNin: "",
    evidenceNote: "",
    consentGiven: false,
    website: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [busy, setBusy] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  function next() { setErr(""); if (validateStep()) setStep(s => s + 1); }
  function back() { setErr(""); setStep(s => s - 1); }

  function validateStep(): boolean {
    if (step === 1) {
      if (!form.category) { setErr("Select a category."); return false; }
      if (!form.severity) { setErr("Select a severity."); return false; }
    }
    if (step === 2) {
      if (form.description.trim().length < 30) { setErr("Description must be at least 30 characters."); return false; }
      if (form.description.length > 2000) { setErr("Description too long (max 2000)."); return false; }
      if (!form.location) { setErr("Select the district where this happened."); return false; }
    }
    if (step === 4) {
      if (!form.isAnonymous) {
        if (form.reporterName.trim().length < 2) { setErr("Enter your name or choose anonymous."); return false; }
        if (!form.reporterPhone.trim()) { setErr("Enter your phone or choose anonymous."); return false; }
      }
    }
    return true;
  }

  function addFiles(newFiles: FileList | null) {
    if (!newFiles) return;
    setFileError("");
    const arr = Array.from(newFiles);
    for (const f of arr) {
      if (f.size > MAX_FILE_SIZE) { setFileError(f.name + " is too large (max 5MB)."); return; }
      if (!ALLOWED_TYPES.includes(f.type)) { setFileError(f.name + " has unsupported type. Use JPG, PNG, WEBP, or PDF."); return; }
    }
    setFiles(prev => [...prev, ...arr].slice(0, 5));
  }

  function removeFile(i: number) { setFiles(prev => prev.filter((_, idx) => idx !== i)); }

  async function submit() {
    if (!form.consentGiven) { setErr("You must agree to the declaration."); return; }
    setBusy(true); setErr("");
    try {
      const payload: any = {
        category: form.category,
        severity: form.severity,
        description: form.description.trim(),
        location: form.location,
        region: form.region.trim() || undefined,
        budgetReference: form.budgetReference.trim() || undefined,
        isAnonymous: form.isAnonymous,
        evidenceNote: form.evidenceNote.trim() || undefined,
        website: form.website,
      };
      if (!form.isAnonymous) {
        payload.reporterName = form.reporterName.trim();
        payload.reporterPhone = form.reporterPhone.trim();
        payload.reporterNin = form.reporterNin.trim() || undefined;
      }
      const res = await api.post("/corruption", payload);
      const code = res.data.trackingCode || res.data.code || "";
      setTrackingCode(code);
      if (files.length > 0 && code) {
        for (const file of files) {
          try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("trackingCode", code);
            await api.post("/corruption/evidence", formData, {
              headers: { "Content-Type": "multipart/form-data" },
            });
          } catch {}
        }
      }
    } catch (ex: any) {
      setErr(ex.response?.data?.error || "Failed to submit. Check connection.");
    } finally {
      setBusy(false);
    }
  }

  function copyCode() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(trackingCode);
      setCopied(true);
      setTimeout(function() { setCopied(false); }, 2000);
    }
  }

  if (trackingCode) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <Card className="border-2 border-success/30 bg-success/5 text-center">
          <CardBody className="space-y-4 p-8">
            <CheckCircle className="w-16 h-16 text-success mx-auto" />
            <h2 className="text-2xl font-black text-text">Report Submitted</h2>
            <p className="text-muted">Your report has been securely recorded. Save this tracking code to check its status.</p>
            <div className="bg-brand-black text-brand-yellow p-4 rounded-card">
              <p className="text-xs uppercase tracking-wider mb-2 font-bold">Your Tracking Code</p>
              <div className="flex items-center justify-center gap-2">
                <span className="font-mono text-2xl font-bold tracking-wider">{trackingCode}</span>
                <button onClick={copyCode} className="p-2 hover:bg-white/10 rounded-lg" title="Copy">
                  {copied ? <CheckCircle className="w-5 h-5 text-success" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <div className="bg-warning/10 border border-warning/30 rounded-card p-3 text-xs text-warning text-left">
              <p className="font-bold mb-1 flex items-center gap-1"><Shield className="w-4 h-4" /> IMPORTANT</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Write this code down or take a screenshot</li>
                <li>We cannot recover it if lost (protects your anonymity)</li>
                <li>Use it at /corruption/track to see progress</li>
                <li>Reports are retained for 7 years unless under investigation</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <a href="/corruption/track" className="flex-1 py-2.5 bg-accent text-white font-bold rounded-control text-center hover:bg-accent-hover">Track Report</a>
              <a href="/dashboard" className="flex-1 py-2.5 bg-surface-alt text-text font-bold rounded-control text-center hover:bg-bg">Back to Home</a>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <>
      <PageHeader title="Report Corruption" description="Your identity is protected. Encrypted under whistleblower standards." />

      <div className="max-w-3xl mx-auto space-y-4">
        <Card>
          <CardBody className="p-3">
            <div className="flex items-center justify-between text-xs font-bold">
              {[1,2,3,4,5].map(function(n) {
                return (
                  <div key={n} className="flex items-center flex-1">
                    <div className={"w-8 h-8 rounded-full flex items-center justify-center " + (step >= n ? "bg-accent text-white" : "bg-surface-alt text-subtle")}>
                      {step > n ? <CheckCircle className="w-5 h-5" /> : n}
                    </div>
                    {n < 5 && <div className={"flex-1 h-0.5 mx-1 " + (step > n ? "bg-accent" : "bg-surface-alt")} />}
                  </div>
                );
              })}
            </div>
            <p className="text-center text-xs text-muted mt-2">
              {step === 1 && "Category & Severity"}
              {step === 2 && "Description & Location"}
              {step === 3 && "Evidence (Optional)"}
              {step === 4 && "Who You Are"}
              {step === 5 && "Review & Submit"}
            </p>
          </CardBody>
        </Card>

        {err && <div role="alert" className="p-3 bg-error/10 text-error rounded-card text-sm border border-error/30">{err}</div>}

        <Card>
          <CardBody className="space-y-4">
            {step === 1 && (
              <>
                <div>
                  <label className="text-xs font-bold text-text">Category *</label>
                  <select className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select the type of corruption...</option>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-text">Severity *</label>
                  <div className="space-y-2 mt-1">
                    {SEVERITIES.map(s => (
                      <label key={s.value} className={"flex items-start gap-2 p-3 rounded-card border cursor-pointer " + (form.severity === s.value ? "border-accent bg-accent/5" : "border-border")}>
                        <input type="radio" name="severity" value={s.value} checked={form.severity === s.value} onChange={e => setForm({ ...form, severity: e.target.value })} className="w-4 h-4 mt-0.5 accent-accent" />
                        <span className="text-sm text-text">{s.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="text-xs font-bold text-text">What happened? *</label>
                  <textarea className="w-full mt-1 px-3 py-2 bg-surface border border-border rounded-control text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" rows={6} maxLength={2000} placeholder="Describe the incident. Include who, what, when, where, and how. Minimum 30 characters." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                  <p className="text-xs text-subtle mt-1">{form.description.length}/2000 (min 30)</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-text">District *</label>
                    <select className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}>
                      <option value="">Select district...</option>
                      {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-text">Region (optional)</label>
                    <select className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                      <option value="">Select region...</option>
                      <option value="Central">Central</option>
                      <option value="Eastern">Eastern</option>
                      <option value="Northern">Northern</option>
                      <option value="Western">Western</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-text">Budget Reference (optional)</label>
                  <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" placeholder="e.g., MoH/2025/1234" value={form.budgetReference} onChange={e => setForm({ ...form, budgetReference: e.target.value })} />
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <label className="text-xs font-bold text-text">Upload Evidence (optional)</label>
                  <p className="text-xs text-subtle mt-1">Photos or PDFs. Max 5 files, 5MB each.</p>
                  <div className="mt-3">
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-card p-6 cursor-pointer hover:border-accent transition">
                      <Upload className="w-8 h-8 text-subtle mb-2" />
                      <span className="text-sm font-bold text-text">Click to upload files</span>
                      <span className="text-xs text-subtle mt-1">JPG, PNG, WEBP, PDF (max 5MB each)</span>
                      <input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e => addFiles(e.target.files)} className="hidden" />
                    </label>
                  </div>
                  {fileError && <p className="text-xs text-error mt-2">{fileError}</p>}
                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 bg-surface-alt rounded-card">
                          <FileText className="w-4 h-4 text-subtle" />
                          <span className="text-sm flex-1 truncate text-text">{f.name}</span>
                          <span className="text-xs text-subtle">{(f.size / 1024).toFixed(0)} KB</span>
                          <button onClick={() => removeFile(i)} className="p-1 hover:bg-surface rounded"><X className="w-3.5 h-3.5 text-subtle" /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-xs font-bold text-text">Evidence Notes (optional)</label>
                  <textarea className="w-full mt-1 px-3 py-2 bg-surface border border-border rounded-control text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" rows={2} placeholder="Describe what the evidence shows..." value={form.evidenceNote} onChange={e => setForm({ ...form, evidenceNote: e.target.value })} />
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="bg-info/10 border border-info/30 rounded-card p-3">
                  <p className="text-sm text-info flex items-start gap-2">
                    <Shield className="w-5 h-5 shrink-0 mt-0.5" />
                    <span><strong>Anonymous by default.</strong> Choose to stay anonymous — we won't ask for your name, phone, or NIN.</span>
                  </p>
                </div>
                <label className="flex items-center gap-2 p-3 rounded-card border border-border cursor-pointer">
                  <input type="checkbox" checked={form.isAnonymous} onChange={e => setForm({ ...form, isAnonymous: e.target.checked })} className="w-4 h-4 accent-accent" />
                  <span className="text-sm font-bold text-text">Submit anonymously (recommended)</span>
                </label>
                {!form.isAnonymous && (
                  <div className="space-y-3 pt-2 border-t border-border">
                    <p className="text-xs text-subtle">Since you chose to identify yourself, we need contact info so investigators can follow up.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-text">Your Name *</label>
                        <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" value={form.reporterName} onChange={e => setForm({ ...form, reporterName: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-text">Phone *</label>
                        <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" placeholder="+256..." value={form.reporterPhone} onChange={e => setForm({ ...form, reporterPhone: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-text">NIN (optional, for verification only)</label>
                      <input className="w-full h-11 mt-1 px-3 bg-surface border border-border rounded-control text-text font-mono uppercase placeholder:text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" maxLength={14} placeholder="CM12345678ABCD" value={form.reporterNin} onChange={e => setForm({ ...form, reporterNin: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") })} />
                      <p className="text-xs text-subtle mt-1">NIN is hashed and never stored in plain text.</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {step === 5 && (
              <>
                <h3 className="text-lg font-bold text-text">Review Your Report</h3>
                <div className="space-y-2 text-sm bg-surface-alt rounded-card p-4">
                  <div className="flex justify-between"><span className="text-muted">Category:</span><span className="font-bold text-text">{CATEGORIES.find(c => c.value === form.category)?.label}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Severity:</span><span className="font-bold text-text">{SEVERITIES.find(s => s.value === form.severity)?.label}</span></div>
                  <div className="flex justify-between"><span className="text-muted">District:</span><span className="font-bold text-text">{form.location}</span></div>
                  {form.region && <div className="flex justify-between"><span className="text-muted">Region:</span><span className="font-bold text-text">{form.region}</span></div>}
                  <div className="flex justify-between"><span className="text-muted">Reporter:</span><span className="font-bold text-text">{form.isAnonymous ? "Anonymous" : form.reporterName}</span></div>
                  {files.length > 0 && <div className="flex justify-between"><span className="text-muted">Evidence files:</span><span className="font-bold text-text">{files.length}</span></div>}
                </div>
                <div className="bg-surface-alt rounded-card p-4 text-sm">
                  <p className="text-xs font-bold text-muted uppercase mb-1">Description</p>
                  <p className="text-text whitespace-pre-wrap">{form.description}</p>
                </div>
                <div className="bg-warning/10 border border-warning/30 rounded-card p-3 text-xs text-warning">
                  <p className="font-bold mb-1 flex items-center gap-1"><Info className="w-4 h-4" /> Before you submit</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Reports are retained for 7 years unless under investigation</li>
                    <li>You can request withdrawal before investigation begins</li>
                    <li>False reports may lead to account suspension</li>
                    <li>All data is encrypted in transit and at rest</li>
                  </ul>
                </div>
                <label className="flex items-start gap-2 p-3 rounded-card border border-border cursor-pointer">
                  <input type="checkbox" checked={form.consentGiven} onChange={e => setForm({ ...form, consentGiven: e.target.checked })} className="w-4 h-4 mt-0.5 accent-accent" />
                  <span className="text-xs text-muted leading-relaxed">
                    I declare that the information provided is true to the best of my knowledge. I understand that this report will be handled per PLU's Whistleblower Protection Policy.
                  </span>
                </label>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
              </>
            )}

            <div className="flex gap-2 pt-3 border-t border-border">
              {step > 1 && (
                <Button variant="secondary" onClick={back} disabled={busy}>
                  <ChevronLeft className="w-4 h-4" /> Back
                </Button>
              )}
              {step < 5 && (
                <Button onClick={next} className="flex-1">
                  Continue <ChevronRight className="w-4 h-4" />
                </Button>
              )}
              {step === 5 && (
                <Button variant="danger" onClick={submit} disabled={busy || !form.consentGiven} loading={busy} className="flex-1">
                  {!busy && <Lock className="w-4 h-4" />}
                  {busy ? "Submitting Securely..." : "Submit Report"}
                </Button>
              )}
            </div>
          </CardBody>
        </Card>

        <div className="flex items-center justify-center gap-4 text-xs text-muted">
          <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Encrypted</span>
          <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Confidential</span>
          <a href="/corruption/track" className="text-error font-bold hover:underline">Already have a code? Track →</a>
        </div>
      </div>
    </>
  );
}
