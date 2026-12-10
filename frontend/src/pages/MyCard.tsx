import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { api } from "../lib/apiBase";
import { ArrowLeft, Download, Share2, Copy, CheckCircle, QrCode as QrIcon, Info } from "lucide-react";
import QRCode from "qrcode";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";

const VERIFY_BASE = "https://plu-app.pages.dev/verify";

export default function MyCard() {
  const navigate = useNavigate();
  const { member } = useAuth() as any;
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const pcNumber = member?.pcNumber || "";
  const verifyUrl = pcNumber ? VERIFY_BASE + "?code=" + encodeURIComponent(pcNumber) : "";

  useEffect(function() {
    if (!verifyUrl) return;
    QRCode.toDataURL(verifyUrl, {
      width: 400,
      margin: 2,
      color: { dark: "#0B0B0B", light: "#FFFFFF" },
      errorCorrectionLevel: "H",
    })
      .then(function(dataUrl) { setQrDataUrl(dataUrl); })
      .catch(function() {});
  }, [verifyUrl]);

  async function copyLink() {
    if (!verifyUrl) return;
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      setTimeout(function() { setCopied(false); }, 2000);
    } catch {}
  }

  async function share() {
    if (!verifyUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My PLU Membership Card",
          text: "Verify my PLU membership: " + pcNumber,
          url: verifyUrl,
        });
      } catch {}
    } else {
      copyLink();
    }
  }

  async function downloadPdf() {
    setDownloading(true);
    try {
      const token = localStorage.getItem("plu_token");
      const res = await fetch(api("/members/me/card.pdf"), {
        headers: { Authorization: "Bearer " + token },
      });
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "PLU-Card-" + pcNumber + ".pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("Could not download PDF. Try again.");
    } finally {
      setDownloading(false);
    }
  }

  if (!member) {
    return (
      <div className="p-8 text-center text-muted">
        Loading your card...
      </div>
    );
  }

  const statusTone =
    member.status === "ACTIVE"    ? "success" as const :
    member.status === "SUSPENDED" ? "error"   as const :
                                    "warning" as const;

  return (
    <>
      <PageHeader
        title="My Card"
        description="Your digital PLU membership card."
        actions={
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        }
      />

      <div className="max-w-md mx-auto space-y-4 pb-8">

        {/* The card itself — branded look is preserved on purpose */}
        <div className="relative">
          <div className="bg-gradient-to-br from-[#0B0B0B] via-[#1A1A1A] to-[#0B0B0B] rounded-2xl p-5 shadow-2xl border-2 border-[#FFD400]/40">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-[#FFD400] font-black text-xs tracking-wider">PATRIOTIC LEAGUE</p>
                <p className="text-[#FFD400] font-black text-xs tracking-wider">OF UGANDA</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-[10px] uppercase">Member Card</p>
                <p className="text-white font-bold text-xs">{member.role || "CADRE"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-16 h-16 rounded-lg bg-[#FFD400]/20 flex items-center justify-center border-2 border-[#FFD400]/50">
                <span className="text-[#FFD400] font-black text-2xl">{member.name?.charAt(0) || "?"}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-base truncate">{member.name}</p>
                <p className="text-[#FFD400] font-mono text-sm font-bold">{member.pcNumber}</p>
                <p className="text-white/60 text-xs capitalize">{member.region || "Uganda"}</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-2 flex items-center justify-between gap-2">
              <div className="text-left">
                <p className="text-[#667085] text-[9px] uppercase font-bold">Status</p>
                <p className={"text-xs font-bold " +
                  (member.status === "ACTIVE"    ? "text-[#067647]" :
                   member.status === "SUSPENDED" ? "text-[#B42318]" :
                                                   "text-[#B54708]")}>
                  {member.status}
                </p>
              </div>
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="QR" className="w-16 h-16" />
              ) : (
                <div className="w-16 h-16 bg-[#F1F4F9] rounded flex items-center justify-center">
                  <QrIcon className="w-8 h-8 text-[#667085]" />
                </div>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between text-[10px] text-white/50">
              <span>
                Member since{" "}
                {member.createdAt
                  ? new Date(member.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })
                  : "2026"}
              </span>
              <span>Scan to verify</span>
            </div>
          </div>
        </div>

        {/* Info box */}
        <Card>
          <CardBody>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-control bg-info/10 shrink-0">
                <Info className="w-4 h-4 text-info" />
              </div>
              <div>
                <p className="font-bold text-sm text-text mb-1">How to use your card</p>
                <ul className="list-disc pl-4 text-sm text-muted space-y-1">
                  <li>Show this screen at PLU events or offices</li>
                  <li>Anyone can scan the QR code to verify your membership</li>
                  <li>Download the PDF to print or add to wallet</li>
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={downloadPdf} disabled={downloading} loading={downloading}>
            {!downloading && <Download className="w-4 h-4" />}
            {downloading ? "Loading..." : "PDF"}
          </Button>
          <Button variant="secondary" onClick={share}>
            <Share2 className="w-4 h-4" /> Share
          </Button>
        </div>

        <Button variant="ghost" onClick={copyLink} className="w-full">
          {copied ? <CheckCircle className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied!" : "Copy verification link"}
        </Button>

        {/* Status badge for screen readers / quick glance */}
        <div className="flex justify-center">
          <Badge tone={statusTone}>{member.status}</Badge>
        </div>
      </div>
    </>
  );
}
