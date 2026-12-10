import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { ArrowLeft, Shield, Download, Trash2, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";

interface ConsentItem {
  granted: boolean;
  required: boolean;
  label: string;
  description: string;
  updatedAt: string | null;
}

export default function Consent() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [consents, setConsents] = useState<{ [k: string]: ConsentItem }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showEraseConfirm, setShowEraseConfirm] = useState(false);
  const [eraseText, setEraseText] = useState("");

  useEffect(function() { load(); }, []);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const r = await fetch(api("/privacy/consent"), {
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setConsents(data.consents || {});
      setLastUpdated(data.lastUpdated);
    } catch {
      setError("Could not load your consent settings");
    } finally {
      setLoading(false);
    }
  }

  function toggle(scope: string) {
    const c = consents[scope];
    if (!c || c.required) return;
    setConsents({
      ...consents,
      [scope]: { ...c, granted: !c.granted },
    });
    setSuccess("");
  }

  async function save() {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const payload: { [k: string]: boolean } = {};
      for (const [k, v] of Object.entries(consents)) {
        payload[k] = v.granted;
      }
      const r = await fetch(api("/privacy/consent"), {
        method: "PATCH",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ consents: payload }),
      });
      if (!r.ok) {
        const err = await r.json().catch(function() { return {}; });
        throw new Error(err.error || "Save failed");
      }
      setSuccess("Your consent preferences have been saved");
      await load();
    } catch (err: any) {
      setError(err.message || "Could not save");
    } finally {
      setSaving(false);
    }
  }

  async function downloadData() {
    try {
      const r = await fetch(api("/privacy/access"), {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "PLU-Data-Export-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Could not download your data");
    }
  }

  async function eraseAll() {
    if (eraseText !== "DELETE") return;
    try {
      const r = await fetch(api("/privacy/erase"), {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });
      if (!r.ok) throw new Error();
      setShowEraseConfirm(false);
      alert("Your personal data has been pseudonymized. You will be logged out.");
      localStorage.removeItem("plu_token");
      navigate("/login");
    } catch {
      setError("Erasure failed. Contact support.");
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-ink-500 flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading your preferences...
      </div>
    );
  }

  const REQUIRED_SCOPES = ["core", "legal"];
  const OPTIONAL_SCOPES = ["marketing", "research", "shared"];

  return (
    <div className="max-w-2xl mx-auto space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={function() { navigate(-1); }} className="flex items-center gap-2 text-ink-600">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <h1 className="text-lg font-bold text-ink-900">Privacy & Consent</h1>
        <div className="w-8" />
      </div>

      <div className="card p-5 bg-gradient-to-r from-ink-900 to-ink-800 text-white border-0">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-plu-yellow flex-shrink-0" />
          <div>
            <h2 className="font-bold">Your Data, Your Choice</h2>
            <p className="text-sm text-white/70 mt-1">
              PLU complies with Uganda's Data Protection and Privacy Act (2019) and GDPR best practices. You control what we do with your data.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" /> {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm flex items-center gap-2">
          <CheckCircle className="w-4 h-4 flex-shrink-0" /> {success}
        </div>
      )}

      <div className="card p-5 space-y-4">
        <h2 className="font-bold text-ink-900">Required</h2>
        <p className="text-xs text-ink-500 -mt-2">These are necessary for your PLU membership and cannot be disabled.</p>

        {REQUIRED_SCOPES.map(function(scope) {
          const c = consents[scope];
          if (!c) return null;
          return (
            <div key={scope} className="flex items-start gap-3 p-3 bg-ink-50 rounded-xl">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-ink-900 text-sm">{c.label}</p>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">REQUIRED</span>
                </div>
                <p className="text-xs text-ink-600 mt-1">{c.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-5 space-y-4">
        <h2 className="font-bold text-ink-900">Optional</h2>
        <p className="text-xs text-ink-500 -mt-2">Turn these on or off anytime. Changes take effect immediately.</p>

        {OPTIONAL_SCOPES.map(function(scope) {
          const c = consents[scope];
          if (!c) return null;
          return (
            <div key={scope} className="flex items-start gap-3 p-3 border border-ink-200 rounded-xl">
              <button
                onClick={function() { toggle(scope); }}
                className={"w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition " + (c.granted ? "bg-plu-yellow" : "bg-ink-200")}
                aria-label={"Toggle " + c.label}
              >
                {c.granted ? <CheckCircle className="w-5 h-5 text-ink-900" /> : <div className="w-5 h-5 rounded-full bg-white" />}
              </button>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-ink-900 text-sm">{c.label}</p>
                  <span className={"text-[10px] font-bold px-1.5 py-0.5 rounded " + (c.granted ? "bg-emerald-100 text-emerald-700" : "bg-ink-100 text-ink-500")}>
                    {c.granted ? "ON" : "OFF"}
                  </span>
                </div>
                <p className="text-xs text-ink-600 mt-1">{c.description}</p>
                {c.updatedAt && (
                  <p className="text-[10px] text-ink-400 mt-1">
                    Last updated {new Date(c.updatedAt).toLocaleString("en-GB")}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        <button
          onClick={save}
          disabled={saving}
          className="w-full py-2.5 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {saving ? "Saving..." : "Save Preferences"}
        </button>
      </div>

      <div className="card p-5 space-y-3">
        <h2 className="font-bold text-ink-900">Your Data Rights</h2>
        <p className="text-xs text-ink-500 -mt-2">Under Uganda DPPA and GDPR, you have the right to access, correct, and delete your data.</p>

        <button
          onClick={downloadData}
          className="w-full flex items-center gap-2 p-3 border border-ink-200 rounded-xl hover:bg-ink-50 text-left"
        >
          <Download className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <div>
            <p className="font-bold text-ink-900 text-sm">Download My Data</p>
            <p className="text-xs text-ink-500">Get a JSON file with everything PLU has about you</p>
          </div>
        </button>

        <button
          onClick={function() { setShowEraseConfirm(true); }}
          className="w-full flex items-center gap-2 p-3 border border-rose-200 rounded-xl hover:bg-rose-50 text-left"
        >
          <Trash2 className="w-5 h-5 text-rose-600 flex-shrink-0" />
          <div>
            <p className="font-bold text-rose-700 text-sm">Delete My Account & Data</p>
            <p className="text-xs text-ink-500">Pseudonymize all personal info (irreversible)</p>
          </div>
        </button>
      </div>

      {lastUpdated && (
        <p className="text-xs text-ink-400 text-center">
          Consent record last updated: {new Date(lastUpdated).toLocaleString("en-GB")}
        </p>
      )}

      {showEraseConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={function() { setShowEraseConfirm(false); }}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4" onClick={function(e) { e.stopPropagation(); }}>
            <div className="flex items-center gap-2 text-rose-700">
              <AlertTriangle className="w-6 h-6" />
              <h2 className="font-black text-lg">Delete Everything?</h2>
            </div>
            <div className="text-sm text-ink-600 space-y-2">
              <p>This will <strong className="text-rose-700">permanently pseudonymize</strong> your account. All personal data (name, phone, email, location) will be erased.</p>
              <p>Your PC number and audit records will remain for legal compliance, but they will no longer be linked to you.</p>
              <p><strong>This cannot be undone.</strong> You will be logged out immediately.</p>
            </div>
            <div>
              <label className="text-xs font-bold text-ink-700">Type <span className="font-mono bg-ink-100 px-1 py-0.5 rounded">DELETE</span> to confirm:</label>
              <input
                type="text"
                value={eraseText}
                onChange={function(e) { setEraseText(e.target.value); }}
                className="w-full mt-2 px-3 py-2 border border-ink-200 rounded-lg font-mono"
                placeholder="DELETE"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={function() { setShowEraseConfirm(false); }} className="flex-1 py-2.5 border border-ink-200 rounded-xl font-bold text-sm hover:bg-ink-50">
                Cancel
              </button>
              <button
                onClick={eraseAll}
                disabled={eraseText !== "DELETE"}
                className="flex-1 py-2.5 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 disabled:opacity-50"
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}