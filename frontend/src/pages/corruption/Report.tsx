import { useState } from "react";
import { api } from "../../lib/api";
import {
  AlertTriangle, Loader2, CheckCircle, Copy, Shield, ChevronRight, ChevronLeft,
  Upload, FileText, X, Lock, Eye, Info
} from "lucide-react";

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
        <div className="card p-8 text-center space-y-4 bg-emerald-50 border-2 border-emerald-300">
          <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
          <h2 className="text-2xl font-black text-ink-900">Report Submitted</h2>
          <p className="text-ink-600">Your report has been securely recorded. Save this tracking code to check its status at any time.</p>
          <div className="bg-ink-900 text-plu-yellow p-4 rounded-xl">
            <p className="text-xs uppercase tracking-wider mb-2 font-bold">Your Tracking Code</p>
            <div className="flex items-center justify-center gap-2">
              <span className="font-mono text-2xl font-bold tracking-wider">{trackingCode}</span>
              <button onClick={copyCode} className="p-2 hover:bg-white/10 rounded-lg" title="Copy">
                {copied ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 text-left">
            <p className="font-bold mb-1 flex items-center gap-1"><Shield className="w-4 h-4" /> IMPORTANT</p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Write this code down or take a screenshot</li>
              <li>We cannot recover it if lost (protects your anonymity)</li>
              <li>Use it at /corruption/track to see progress</li>
              <li>Reports are retained for 7 years unless under investigation</li>
            </ul>
          </div>
          <div className="flex gap-2">
            <a href="/corruption/track" className="flex-1 py-2.5 bg-plu-yellow text-ink-900 font-bold rounded-xl text-center hover:bg-yellow-300">Track Report</a>
            <a href="/dashboard" className="flex-1 py-2.5 bg-ink-100 text-ink-900 font-bold rounded-xl text-center hover:bg-ink-200">Back to Home</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="card p-5 bg-plu-red text-white border-none">
        <h1 className="text-xl font-bold flex items-center gap-2"><AlertTriangle className="w-6 h-6" /> Report Corruption</h1>
        <p className="text-sm text-red-100 mt-1">Your identity is protected. Reports are encrypted and handled per international whistleblower standards.</p>
      </div>

      <div className="card p-3">
        <div className="flex items-center justify-between text-xs font-bold">
          {[1,2,3,4,5].map(function(n) {
            return (
              <div key={n} className="flex items-center flex-1">
                <div className={"w-8 h-8 rounded-full flex items-center justify-center " + (step >= n ? "bg-plu-yellow text-ink-900" : "bg-ink-100 text-ink-400")}>
                  {step > n ? <CheckCircle className="w-5 h-5" /> : n}
                </div>
                {n < 5 && <div className={"flex-1 h-0.5 mx-1 " + (step > n ? "bg-plu-yellow" : "bg-ink-100")} />}
              </div>
            );
          })}
        </div>
        <p className="text-center text-xs text-ink-500 mt-2">
          {step === 1 && "Category & Severity"}
          {step === 2 && "Description & Location"}
          {step === 3 && "Evidence (Optional)"}
          {step === 4 && "Who You Are"}
          {step === 5 && "Review & Submit"}
        </p>
      </div>

      {err && <div className="p-3 bg-rose-50 text-rose-700 rounded-xl text-sm border border-rose-200">{err}</div>}

      <div className="card p-5 space-y-4">
        {step === 1 && (
          <>
            <div>
              <label className="text-xs font-bold text-ink-700">Category *</label>
              <select className="input mt-1" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                <option value="">Select the type of corruption...</option>
                {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Severity *</label>
              <div className="space-y-2 mt-1">
                {SEVERITIES.map(s => (
                  <label key={s.value} className={"flex items-start gap-2 p-3 rounded-lg border cursor-pointer " + (form.severity === s.value ? "border-plu-yellow bg-plu-yellow/10" : "border-ink-200")}>
                    <input type="radio" name="severity" value={s.value} checked={form.severity === s.value} onChange={e => setForm({ ...form, severity: e.target.value })} className="w-4 h-4 mt-0.5" />
                    <span className="text-sm">{s.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label className="text-xs font-bold text-ink-700">What happened? *</label>
              <textarea className="input mt-1" rows={6} maxLength={2000} placeholder="Describe the incident. Include who, what, when, where, and how. Minimum 30 characters." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              <p className="text-xs text-ink-400 mt-1">{form.description.length}/2000 (min 30)</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-ink-700">District *</label>
                <select className="input mt-1" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}>
                  <option value="">Select district...</option>
                  {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-ink-700">Region (optional)</label>
                <select className="input mt-1" value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
                  <option value="">Select region...</option>
                  <option value="Central">Central</option>
                  <option value="Eastern">Eastern</option>
                  <option value="Northern">Northern</option>
                  <option value="Western">Western</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Budget Reference (optional)</label>
              <input className="input mt-1" placeholder="e.g., MoH/2025/1234" value={form.budgetReference} onChange={e => setForm({ ...form, budgetReference: e.target.value })} />
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label className="text-xs font-bold text-ink-700">Upload Evidence (optional)</label>
              <p className="text-xs text-ink-500 mt-1">Photos or PDFs. Max 5 files, 5MB each. Optional — report can be submitted without evidence.</p>
              <div className="mt-3">
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-ink-300 rounded-xl p-6 cursor-pointer hover:border-plu-yellow transition">
                  <Upload className="w-8 h-8 text-ink-400 mb-2" />
                  <span className="text-sm font-bold text-ink-700">Click to upload files</span>
                  <span className="text-xs text-ink-500 mt-1">JPG, PNG, WEBP, PDF (max 5MB each)</span>
                  <input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" onChange={e => addFiles(e.target.files)} className="hidden" />
                </label>
              </div>
              {fileError && <p className="text-xs text-rose-600 mt-2">{fileError}</p>}
              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-ink-50 rounded-lg">
                      <FileText className="w-4 h-4 text-ink-500" />
                      <span className="text-sm flex-1 truncate">{f.name}</span>
                      <span className="text-xs text-ink-400">{(f.size / 1024).toFixed(0)} KB</span>
                      <button onClick={() => removeFile(i)} className="p-1 hover:bg-ink-200 rounded"><X className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Evidence Notes (optional)</label>
              <textarea className="input mt-1" rows={2} placeholder="Describe what the evidence shows..." value={form.evidenceNote} onChange={e => setForm({ ...form, evidenceNote: e.target.value })} />
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
              <p className="text-sm text-blue-800 flex items-start gap-2">
                <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span><strong>Anonymous by default.</strong> Choose to stay anonymous — we won't ask for your name, phone, or NIN. You can still track your report with the code we give you.</span>
              </p>
            </div>
            <label className="flex items-center gap-2 p-3 rounded-lg border border-ink-200 cursor-pointer">
              <input type="checkbox" checked={form.isAnonymous} onChange={e => setForm({ ...form, isAnonymous: e.target.checked })} className="w-4 h-4" />
              <span className="text-sm font-bold">Submit anonymously (recommended)</span>
            </label>
            {!form.isAnonymous && (
              <div className="space-y-3 pt-2 border-t border-ink-100">
                <p className="text-xs text-ink-500">Since you chose to identify yourself, we need contact info so investigators can follow up.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-ink-700">Your Name *</label>
                    <input className="input mt-1" value={form.reporterName} onChange={e => setForm({ ...form, reporterName: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ink-700">Phone *</label>
                    <input className="input mt-1" placeholder="+256..." value={form.reporterPhone} onChange={e => setForm({ ...form, reporterPhone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-ink-700">NIN (optional, for verification only)</label>
                  <input className="input mt-1 font-mono uppercase" maxLength={14} placeholder="CM12345678ABCD" value={form.reporterNin} onChange={e => setForm({ ...form, reporterNin: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") })} />
                  <p className="text-xs text-ink-400 mt-1">NIN is hashed and never stored in plain text. Optional — used only to verify your identity if you request follow-up.</p>
                </div>
              </div>
            )}
          </>
        )}

        {step === 5 && (
          <>
            <h3 className="text-lg font-bold text-ink-900">Review Your Report</h3>
            <div className="space-y-2 text-sm bg-ink-50 rounded-xl p-4">
              <div className="flex justify-between"><span className="text-ink-500">Category:</span><span className="font-bold">{CATEGORIES.find(c => c.value === form.category)?.label}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Severity:</span><span className="font-bold">{SEVERITIES.find(s => s.value === form.severity)?.label}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">District:</span><span className="font-bold">{form.location}</span></div>
              {form.region && <div className="flex justify-between"><span className="text-ink-500">Region:</span><span className="font-bold">{form.region}</span></div>}
              <div className="flex justify-between"><span className="text-ink-500">Reporter:</span><span className="font-bold">{form.isAnonymous ? "Anonymous" : form.reporterName}</span></div>
              {files.length > 0 && <div className="flex justify-between"><span className="text-ink-500">Evidence files:</span><span className="font-bold">{files.length}</span></div>}
            </div>
            <div className="bg-ink-50 rounded-xl p-4 text-sm">
              <p className="text-xs font-bold text-ink-600 uppercase mb-1">Description</p>
              <p className="text-ink-700 whitespace-pre-wrap">{form.description}</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
              <p className="font-bold mb-1 flex items-center gap-1"><Info className="w-4 h-4" /> Before you submit</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Reports are retained for 7 years unless under investigation</li>
                <li>You can request withdrawal before investigation begins</li>
                <li>False reports may lead to account suspension</li>
                <li>All data is encrypted in transit and at rest</li>
              </ul>
            </div>
            <label className="flex items-start gap-2 p-3 rounded-lg border border-ink-200 cursor-pointer">
              <input type="checkbox" checked={form.consentGiven} onChange={e => setForm({ ...form, consentGiven: e.target.checked })} className="w-4 h-4 mt-0.5" />
              <span className="text-xs text-ink-600 leading-relaxed">
                I declare that the information provided is true to the best of my knowledge. I understand that this report will be handled per PLU's Whistleblower Protection Policy and that knowingly false reports may have legal consequences.
              </span>
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} />
          </>
        )}

        <div className="flex gap-2 pt-3 border-t border-ink-100">
          {step > 1 && (
            <button type="button" onClick={back} disabled={busy} className="flex items-center gap-1 px-4 py-2.5 border border-ink-200 rounded-xl text-sm font-bold hover:bg-ink-50">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          )}
          {step < 5 && (
            <button type="button" onClick={next} className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 bg-plu-yellow text-ink-900 rounded-xl text-sm font-bold hover:bg-yellow-300">
              Continue <ChevronRight className="w-4 h-4" />
            </button>
          )}
          {step === 5 && (
            <button type="button" onClick={submit} disabled={busy || !form.consentGiven} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-plu-red text-white rounded-xl text-sm font-bold hover:bg-red-700 disabled:opacity-50">
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {busy ? "Submitting Securely..." : "Submit Report"}
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 text-xs text-ink-500">
        <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Encrypted</span>
        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Confidential</span>
        <a href="/corruption/track" className="text-plu-red font-bold hover:underline">Already have a code? Track →</a>
      </div>
    </div>
  );
}