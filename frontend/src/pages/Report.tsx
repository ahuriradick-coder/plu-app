import { useState } from "react";
import { api } from "../lib/api";

export default function Report() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    district: "",
    involvedParties: "",
    evidenceUrls: "",
    isAnonymous: false,
  });
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const update = (k: string, v: any) => setForm({ ...form, [k]: v });
  const next = () => setStep(s => Math.min(s + 1, 5));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const submit = async () => {
    try {
      setError("");
      const payload = {
        ...form,
        evidenceUrls: form.evidenceUrls.split(",").map(u => u.trim()).filter(Boolean),
      };
      const { data } = await api.post("/corruption", payload);
      setResult(data);
      setStep(5);
    } catch (e: any) {
      setError(e?.response?.data?.error || "Submission failed");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Report Corruption</h1>
      <p className="text-gray-500 mb-6">Step {step} of 5 — your report is confidential.</p>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded h-2 mb-6">
        <div className="bg-blue-600 h-2 rounded" style={{ width: `${step * 20}%` }} />
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">What happened?</h2>
          <input className="border p-2 w-full rounded" placeholder="Short title" value={form.title} onChange={e => update("title", e.target.value)} />
          <textarea className="border p-2 w-full rounded" rows={4} placeholder="Describe the incident..." value={form.description} onChange={e => update("description", e.target.value)} />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Where?</h2>
          <input className="border p-2 w-full rounded" placeholder="Specific location" value={form.location} onChange={e => update("location", e.target.value)} />
          <input className="border p-2 w-full rounded" placeholder="District" value={form.district} onChange={e => update("district", e.target.value)} />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Who was involved?</h2>
          <textarea className="border p-2 w-full rounded" rows={3} placeholder="Names, roles, or descriptions of persons involved" value={form.involvedParties} onChange={e => update("involvedParties", e.target.value)} />
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Evidence (optional)</h2>
          <input className="border p-2 w-full rounded" placeholder="Comma-separated URLs (Drive links, photos)" value={form.evidenceUrls} onChange={e => update("evidenceUrls", e.target.value)} />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.isAnonymous} onChange={e => update("isAnonymous", e.target.checked)} />
            <span className="text-sm">Submit anonymously</span>
          </label>
        </div>
      )}

      {step === 5 && (
        <div className="p-4 bg-green-100 dark:bg-green-900 rounded">
          <h2 className="font-bold mb-2">✅ Report submitted</h2>
          <p>Tracking code: <b>{result?.report?.trackingCode || result?.trackingCode || "—"}</b></p>
          <p className="text-sm mt-2">Save this code to track your report.</p>
        </div>
      )}

      {error && <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      {step < 5 && (
        <div className="flex gap-2 mt-6">
          {step > 1 && <button onClick={prev} className="border px-4 py-2 rounded">Back</button>}
          {step < 4 && <button onClick={next} className="bg-blue-600 text-white px-4 py-2 rounded ml-auto">Next</button>}
          {step === 4 && <button onClick={submit} className="bg-green-600 text-white px-4 py-2 rounded ml-auto">Submit</button>}
        </div>
      )}
    </div>
  );
}