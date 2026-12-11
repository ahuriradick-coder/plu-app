import { Gift, Users, Share2, Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Referral() {
  const [copied, setCopied] = useState(false);
  const link = "https://plu-app.pages.dev/register?ref=PC-100019";

  function copy() {
    navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const referrals = [
    { id: 1, name: "Sarah N.",  status: "Active",     date: "Dec 8, 2026" },
    { id: 2, name: "Peter O.",  status: "Pending",    date: "Dec 6, 2026" },
    { id: 3, name: "John K.",   status: "Active",     date: "Dec 3, 2026" },
  ];

  return (
    <div className="animate-page-in max-w-md mx-auto px-4 pt-4 pb-28">
      <PageHeader
        icon={<Gift className="w-5 h-5" />}
        title="Referral Program"
        description="Invite others and earn rewards when they join."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <Card className="card-lift animate-stagger-1">
          <CardBody>
            <p className="text-xs uppercase font-bold text-subtle mb-1">Total Referrals</p>
            <p className="text-3xl font-extrabold text-text tabular-nums">{referrals.length}</p>
          </CardBody>
        </Card>
        <Card className="card-lift animate-stagger-2">
          <CardBody>
            <p className="text-xs uppercase font-bold text-subtle mb-1">Active</p>
            <p className="text-3xl font-extrabold text-success tabular-nums">
              {referrals.filter(r => r.status === "Active").length}
            </p>
          </CardBody>
        </Card>
        <Card className="card-lift animate-stagger-3">
          <CardBody>
            <p className="text-xs uppercase font-bold text-subtle mb-1">Pending</p>
            <p className="text-3xl font-extrabold text-warning tabular-nums">
              {referrals.filter(r => r.status === "Pending").length}
            </p>
          </CardBody>
        </Card>
      </div>

      <Card className="mb-4">
        <CardBody>
          <h2 className="text-sm font-bold text-text mb-3 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-accent" /> Your Referral Link
          </h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={link}
              readOnly
              className="flex-1 h-11 px-3 bg-surface-alt border border-border rounded-control font-mono text-sm text-text"
            />
            <Button onClick={copy} className="btn-press">
              {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="text-sm font-bold text-text mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" /> Your Referrals
          </h2>
          <div className="space-y-2">
            {referrals.map(r => (
              <div key={r.id} className="flex items-center justify-between p-3 rounded-control bg-surface-alt border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-sm">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-text text-sm">{r.name}</p>
                    <p className="text-xs text-muted">{r.date}</p>
                  </div>
                </div>
                <Badge tone={r.status === "Active" ? "success" : "warning"}>{r.status}</Badge>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}


