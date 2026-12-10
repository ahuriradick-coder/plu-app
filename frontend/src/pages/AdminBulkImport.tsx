import { useState } from "react";
import { api } from "../lib/api";

type Preview = {
  total: number; willCreate: number; duplicateCount: number; invalidCount: number;
  preview: { newRows: any[]; duplicates: any[]; invalid: any[] };
};

export default function AdminBulkImport() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [result, setResult] = useState<any>(null);
  const [merge, setMerge] = useState(false);
  const [loading, setLoading] = useState(false);

  const runPreview = async () => {
    if (!file) return;
    setLoading(true); setResult(null);
    const fd = new FormData(); fd.append("file", file);
    try {
      const r = await api.post("/members/bulk-import/preview", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setPreview(r.data);
    } catch (e: any) { setResult({ error: e.response?.data?.error || e.message }); }
    finally { setLoading(false); }
  };

  const confirmImport = async () => {
    if (!file) return;
    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("merge", merge ? "true" : "false");
    try {
      const r = await api.post("/members/bulk-import", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setResult(r.data); setPreview(null);
    } catch (e: any) { setResult({ error: e.response?.data?.error || e.message }); }
    finally { setLoading(false); }
  };

  const reset = () => { setFile(null); setPreview(null); setResult(null); };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Bulk Member Import</h1>
        <a href="/api/members/export" className="bg-green-600 text-white px-4 py-2 rounded text-sm" download>⬇ Export CSV</a>
      </div>
      <a href="/api/members/bulk-template" className="text-blue-600 underline text-sm block">Download import template</a>

      {!preview && !result && (
        <>
          <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block w-full border rounded p-2" />
          <button onClick={runPreview} disabled={!file || loading} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
            {loading ? "Analyzing…" : "Preview Import"}
          </button>
        </>
      )}

      {preview && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <Stat label="Total" value={preview.total} color="gray" />
            <Stat label="New" value={preview.willCreate} color="green" />
            <Stat label="Duplicates" value={preview.duplicateCount} color="yellow" />
            <Stat label="Invalid" value={preview.invalidCount} color="red" />
          </div>
          {preview.preview.newRows.length > 0 && (
            <Section title={`✅ Will create (${preview.preview.newRows.length})`}>
              {preview.preview.newRows.slice(0, 10).map((r) => <div key={r.row} className="text-sm">Row {r.row}: {r.data.name} — {r.data.phone}</div>)}
            </Section>
          )}
          {preview.preview.duplicates.length > 0 && (
            <Section title={`⚠️ Duplicates (${preview.preview.duplicates.length})`}>
              {preview.preview.duplicates.slice(0, 10).map((r) => <div key={r.row} className="text-sm">Row {r.row}: {r.data.name} — exists as {r.existingName}</div>)}
            </Section>
          )}
          {preview.preview.invalid.length > 0 && (
            <Section title={`❌ Invalid (${preview.preview.invalid.length})`}>
              {preview.preview.invalid.map((r) => <div key={r.row} className="text-sm">Row {r.row}: {r.reason}</div>)}
            </Section>
          )}
          {preview.duplicateCount > 0 && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={merge} onChange={(e) => setMerge(e.target.checked)} />
              Merge duplicates (update existing instead of skipping)
            </label>
          )}
          <div className="flex gap-2">
            <button onClick={confirmImport} disabled={loading || preview.willCreate + (merge ? preview.duplicateCount : 0) === 0} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
              {loading ? "Importing…" : `Confirm (${preview.willCreate} new${merge ? `, ${preview.duplicateCount} merge` : ""})`}
            </button>
            <button onClick={reset} className="border px-4 py-2 rounded">Cancel</button>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-3">
          {result.error ? (
            <div className="bg-red-50 border border-red-300 text-red-800 p-4 rounded">{result.error}</div>
          ) : (
            <div className="bg-green-50 border border-green-300 text-green-900 p-4 rounded space-y-1">
              <div className="font-bold">Import complete</div>
              <div>Created: {result.created}</div>
              {result.updated > 0 && <div>Updated: {result.updated}</div>}
              <div>Skipped: {result.skipped}</div>
            </div>
          )}
          <button onClick={reset} className="bg-blue-600 text-white px-4 py-2 rounded">Import another</button>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color }: any) {
  const map: any = { gray: "bg-gray-100 text-gray-800", green: "bg-green-100 text-green-800", yellow: "bg-yellow-100 text-yellow-800", red: "bg-red-100 text-red-800" };
  return <div className={`rounded-lg p-4 text-center ${map[color]}`}><div className="text-2xl font-bold">{value}</div><div className="text-xs">{label}</div></div>;
}

function Section({ title, children }: any) {
  return <div className="border rounded p-3"><div className="font-semibold mb-2">{title}</div><div className="space-y-1 max-h-48 overflow-auto">{children}</div></div>;
}