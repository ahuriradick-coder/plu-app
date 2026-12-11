import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { ArrowLeft, Download, Share2, Copy, CheckCircle, QrCode } from "lucide-react";
import QRCode from "qrcode";
import { PageHeader } from "../components/ui/PageHeader";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const VERIFY_BASE = "https://plu-app.pages.dev/verify";

export default function MyCard() {
  const navigate = useNavigate();
  const { member } = useAuth() as any; const user = member;
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  const pcNumber = user?.pcNumber || "PC-100019";
  const verifyUrl = VERIFY_BASE + "?code=" + encodeURIComponent(pcNumber);

  useEffect(() => {
    QRCode.toDataURL(verifyUrl, { width: 400, margin: 2, color: { dark: "#0B0B0B", light: "#FFFFFF" } })
      .then(setQr).catch(() => {});
  }, [verifyUrl]);

  function copyLink() {
    navigator.clipboard?.writeText(verifyUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto animate-page-in">
      <PageHeader
        title="My Card"
        description="Your digital PLU membership card."
        actions={<Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}><ArrowLeft className="w-4 h-4" /> Back</Button>}
      />

      <div className="bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] rounded-2xl p-6 shadow-2xl border-2 border-brand-yellow/40 mb-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-brand-yellow font-black text-xs tracking-widest">PATRIOTIC LEAGUE</p>
            <p className="text-brand-yellow font-black text-xs tracking-widest">OF UGANDA</p>
          </div>
          <div className="text-right">
            <p className="text-white/60 text-[10px] uppercase">Member</p>
            <p className="text-white font-bold text-xs">{user?.role || "CADRE"}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-lg bg-brand-yellow/20 flex items-center justify-center border-2 border-brand-yellow/50">
            <span className="text-brand-yellow font-black text-2xl">{user?.name?.charAt(0) || "?"}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-lg truncate">{user?.name || "PLU Administrator"}</p>
            <p className="text-brand-yellow font-mono text-sm font-bold">{pcNumber}</p>
            <p className="text-white/60 text-xs capitalize">{user?.region || "Uganda"}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-3 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-[10px] uppercase font-bold">Status</p>
            <p className="text-success text-xs font-bold">{user?.status || "VERIFIED"}</p>
          </div>
          {qr ? <img src={qr} alt="QR" className="w-16 h-16" /> : <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center"><QrCode className="w-8 h-8 text-gray-400" /></div>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-2">
        <Button onClick={() => alert("PDF download not available in demo")}><Download className="w-4 h-4" /> PDF</Button>
        <Button variant="secondary" onClick={() => navigator.share?.({ title: "My PLU Card", url: verifyUrl })}><Share2 className="w-4 h-4" /> Share</Button>
      </div>

      <Button variant="ghost" onClick={copyLink} className="w-full">
        {copied ? <CheckCircle className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
        {copied ? "Copied!" : "Copy verification link"}
      </Button>
    </div>
  );
}




