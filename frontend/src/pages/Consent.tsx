import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api , apiFetch} from "../lib/apiBase";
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
  const [error, setError] = useState("");

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const r = await apiFetch("/privacy/consent", { headers: { Authorization: "Bearer " + token } });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setConsents(data.consents || {});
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
  }

  async function save() {
    setSaving(true);
    try {
      const payload: { [k: string]: boolean } = {};
      for (const [k, v] of Object.entries(consents)) payload[k] = v.granted;
      const r = await apiFetch("/privacy/consent", {
        method: "PATCH",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ consents: payload }),
      });
      if (!r.ok) throw new Error();
      await load();
    } catch {
      setError("Could not save");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="p-8 text-center text-muted"><Loader2 className="w-5 h-5 animate-spin inline" /> Loading...</div>;

  const REQUIRED = ["core", "legal"];
  const OPTIONAL = ["marketing", "research", "shared"];

  return (
    <div className="animate-page-in max-w-md mx-auto">
      <PageHeader
        title="Privacy & Consent"
        description="Your data, your choice — under DPPA 2019 and GDPR."
        actions={<Button variant="ghost" size="sm" onClick={() => navigate(-1)}><ArrowLeft className="w-4 h-4" /> Back</Button>}
      />

      <Card className="mb-4">
        <CardBody>
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-accent shrink-0" />
            <div>
              <h2 className="font-bold text-text">Your Data, Your Choice</h2>
              <p className="text-sm text-muted mt-1">PLU complies with Uganda's Data Protection and Privacy Act.</p>
            </div>
          </div>
        </CardBody>
      </Card>

      {error && <div className="p-3 bg-error/10 border border-error/30 rounded-card text-error text-sm mb-4">{error}</div>}

      <Card className="mb-4">
        <CardBody>
          <h2 className="font-bold text-text mb-3">Required</h2>
          <div className="space-y-2">
            {REQUIRED.map(scope => {
              const c = consents[scope];
              if (!c) return null;
              return (
                <div key={scope} className="flex items-start gap-3 p-3 bg-surface-alt rounded-card">
                  <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><p className="font-bold text-text text-sm">{c.label}</p><Badge tone="success">Required</Badge></div>
                    <p className="text-xs text-muted mt-1">{c.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>

      <Card className="mb-4">
        <CardBody>
          <h2 className="font-bold text-text mb-3">Optional</h2>
          <div className="space-y-2">
            {OPTIONAL.map(scope => {
              const c = consents[scope];
              if (!c) return null;
              return (
                <div key={scope} className="flex items-start gap-3 p-3 border border-border rounded-card">
                  <button onClick={() => toggle(scope)} className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${c.granted ? "bg-accent" : "bg-surface-alt"}`}>
                    {c.granted ? <CheckCircle className="w-5 h-5 text-white" /> : <div className="w-5 h-5 rounded-full bg-surface" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2"><p className="font-bold text-text text-sm">{c.label}</p><Badge tone={c.granted ? "success" : "neutral"}>{c.granted ? "ON" : "OFF"}</Badge></div>
                    <p className="text-xs text-muted mt-1">{c.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <Button onClick={save} disabled={saving} loading={saving} className="w-full mt-4">{saving ? "Saving..." : "Save Preferences"}</Button>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="font-bold text-text mb-3">Your Data Rights</h2>
          <button onClick={() => alert("Data export coming soon")} className="w-full flex items-center gap-2 p-3 border border-border rounded-card hover:bg-surface-alt text-left mb-2">
            <Download className="w-5 h-5 text-info shrink-0" />
            <div><p className="font-bold text-text text-sm">Download My Data</p><p className="text-xs text-muted">Get a JSON file with everything PLU has about you</p></div>
          </button>
          <button onClick={() => alert("Account deletion requires confirmation via email")} className="w-full flex items-center gap-2 p-3 border border-error/30 rounded-card hover:bg-error/5 text-left">
            <Trash2 className="w-5 h-5 text-error shrink-0" />
            <div><p className="font-bold text-error text-sm">Delete My Account</p><p className="text-xs text-muted">Pseudonymize all personal info (irreversible)</p></div>
          </button>
        </CardBody>
      </Card>
    </div>
  );
}


