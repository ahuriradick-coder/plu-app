import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { ArrowLeft, Shield, Download, Trash2, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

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
    setConsents({ ...consents, [scope]: { ...c, granted: !c.granted } });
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
      <div className="p-8 text-center text-muted flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading your preferences...
      </div>
    );
  }

  const REQUIRED_SCOPES = ["core", "legal"];
  const OPTIONAL_SCOPES = ["marketing", "research", "shared"];

  return (
    <>
      <PageHeader
        title="Privacy & Consent"
        description="Your data, your choice — under DPPA 2019 and GDPR."
        actions={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        }
      />

      <div className="max-w-2xl mx-auto space-y-4 pb-8">

        <Card className="bg-gradient-to-r from-surface-alt to-surface">
          <CardBody>
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-accent shrink-0" />
              <div>
                <h2 className="font-bold text-text">Your Data, Your Choice</h2>
                <p className="text-sm text-muted mt-1">
                  PLU complies with Uganda's Data Protection and Privacy Act (2019) and GDPR best practices.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {error && (
          <div role="alert" className="p-3 bg-error/10 border border-error/30 rounded-card text-error text-sm flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}
        {success && (
          <div role="status" className="p-3 bg-success/10 border border-success/30 rounded-card text-success text-sm flex items-center gap-2">
            <CheckCircle className="w-4 h-4 shrink-0" /> {success}
          </div>
        )}

        <Card>
          <CardBody className="space-y-4">
            <h2 className="font-bold text-text">Required</h2>
            <p className="text-xs text-subtle">Necessary for your PLU membership and cannot be disabled.</p>

            {REQUIRED_SCOPES.map(function(scope) {
              const c = consents[scope];
              if (!c) return null;
              return (
                <div key={scope} className="flex items-start gap-3 p-3 bg-surface-alt rounded-card">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-text text-sm">{c.label}</p>
                      <Badge tone="success">REQUIRED</Badge>
                    </div>
                    <p className="text-xs text-muted mt-1">{c.description}</p>
                  </div>
                </div>
              );
            })}
          </CardBody>
        </Card>

        <Card>
          <CardBody className="space-y-4">
            <h2 className="font-bold text-text">Optional</h2>
            <p className="text-xs text-subtle">Turn these on or off anytime.</p>

            {OPTIONAL_SCOPES.map(function(scope) {
              const c = consents[scope];
              if (!c) return null;
              return (
                <div key={scope} className="flex items-start gap-3 p-3 border border-border rounded-card">
                  <button
                    onClick={function() { toggle(scope); }}
                    className={"w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition " + (c.granted ? "bg-accent" : "bg-surface-alt")}
                    aria-label={"Toggle " + c.label}
                    aria-pressed={c.granted}
                  >
                    {c.granted ? <CheckCircle className="w-5 h-5 text-white" /> : <div className="w-5 h-5 rounded-full bg-surface" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-text text-sm">{c.label}</p>
                      <Badge tone={c.granted ? "success" : "neutral"}>{c.granted ? "ON" : "OFF"}</Badge>
                    </div>
                    <p className="text-xs text-muted mt-1">{c.description}</p>
                    {c.updatedAt && (
                      <p className="text-[10px] text-subtle mt-1">
                        Last updated {new Date(c.updatedAt).toLocaleString("en-GB")}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            <Button onClick={save} disabled={saving} loading={saving} className="w-full">
              {saving ? "Saving..." : "Save Preferences"}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="space-y-3">
            <h2 className="font-bold text-text">Your Data Rights</h2>
            <p className="text-xs text-subtle">Under Uganda DPPA and GDPR you have the right to access, correct, and delete your data.</p>

            <button
              onClick={downloadData}
              className="w-full flex items-center gap-2 p-3 border border-border rounded-card hover:bg-surface-alt text-left"
            >
              <Download className="w-5 h-5 text-info shrink-0" />
              <div>
                <p className="font-bold text-text text-sm">Download My Data</p>
                <p className="text-xs text-muted">Get a JSON file with everything PLU has about you</p>
              </div>
            </button>

            <button
              onClick={function() { setShowEraseConfirm(true); }}
              className="w-full flex items-center gap-2 p-3 border border-error/30 rounded-card hover:bg-error/5 text-left"
            >
              <Trash2 className="w-5 h-5 text-error shrink-0" />
              <div>
                <p className="font-bold text-error text-sm">Delete My Account & Data</p>
                <p className="text-xs text-muted">Pseudonymize all personal info (irreversible)</p>
              </div>
            </button>
          </CardBody>
        </Card>

        {lastUpdated && (
          <p className="text-xs text-subtle text-center">
            Consent record last updated: {new Date(lastUpdated).toLocaleString("en-GB")}
          </p>
        )}
      </div>

      {showEraseConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={function() { setShowEraseConfirm(false); }}>
          <div className="bg-surface rounded-2xl max-w-md w-full p-6 space-y-4" onClick={function(e) { e.stopPropagation(); }}>
            <div className="flex items-center gap-2 text-error">
              <AlertTriangle className="w-6 h-6" />
              <h2 className="font-black text-lg text-text">Delete Everything?</h2>
            </div>
            <div className="text-sm text-muted space-y-2">
              <p>This will <strong className="text-error">permanently pseudonymize</strong> your account.</p>
              <p>Your PC number and audit records will remain for legal compliance, but they will no longer be linked to you.</p>
              <p><strong className="text-text">This cannot be undone.</strong> You will be logged out immediately.</p>
            </div>
            <div>
              <label className="text-xs font-bold text-text">Type <span className="font-mono bg-surface-alt px-1 py-0.5 rounded">DELETE</span> to confirm:</label>
              <input
                type="text"
                value={eraseText}
                onChange={function(e) { setEraseText(e.target.value); }}
                className="w-full mt-2 h-11 px-3 bg-surface border border-border rounded-control font-mono text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                placeholder="DELETE"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={function() { setShowEraseConfirm(false); }} className="flex-1">
                Cancel
              </Button>
              <Button variant="danger" onClick={eraseAll} disabled={eraseText !== "DELETE"} className="flex-1">
                Delete Forever
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
