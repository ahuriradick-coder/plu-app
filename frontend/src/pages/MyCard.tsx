import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { api } from "../lib/apiBase";
import { ArrowLeft, Download, Share2, Copy, CheckCircle, QrCode as QrIcon } from "lucide-react";
import QRCode from "qrcode";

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
      <div className="p-8 text-center text-ink-500">
        Loading your card...
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={function() { navigate("/dashboard"); }} className="flex items-center gap-2 text-ink-600">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <h1 className="text-lg font-bold text-ink-900">My Card</h1>
        <div className="w-8" />
      </div>

      <div className="relative">
        <div className="bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 rounded-2xl p-5 shadow-2xl border-2 border-plu-yellow/30">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-plu-yellow font-black text-xs tracking-wider">PATRIOTIC LEAGUE</p>
              <p className="text-plu-yellow font-black text-xs tracking-wider">OF UGANDA</p>
            </div>
            <div className="text-right">
              <p className="text-white/60 text-[10px] uppercase">Member Card</p>
              <p className="text-white font-bold text-xs">{member.role || "CADRE"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-16 h-16 rounded-lg bg-plu-yellow/20 flex items-center justify-center border-2 border-plu-yellow/50">
              <span className="text-plu-yellow font-black text-2xl">{member.name?.charAt(0) || "?"}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-base truncate">{member.name}</p>
              <p className="text-plu-yellow font-mono text-sm font-bold">{member.pcNumber}</p>
              <p className="text-white/60 text-xs capitalize">{member.region || "Uganda"}</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-2 flex items-center justify-between gap-2">
            <div className="text-left">
              <p className="text-ink-500 text-[9px] uppercase font-bold">Status</p>
              <p className={"text-xs font-bold " + (member.status === "ACTIVE" ? "text-emerald-600" : member.status === "SUSPENDED" ? "text-rose-600" : "text-amber-600")}>
                {member.status}
              </p>
            </div>
            {qrDataUrl && (
              <img src={qrDataUrl} alt="QR" className="w-16 h-16" />
            )}
            {!qrDataUrl && (
              <div className="w-16 h-16 bg-ink-100 rounded flex items-center justify-center">
                <QrIcon className="w-8 h-8 text-ink-400" />
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px] text-white/50">
            <span>Member since {member.createdAt ? new Date(member.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : "2026"}</span>
            <span>Scan to verify</span>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
        <p className="font-bold mb-1">How to use your card</p>
        <ul className="list-disc pl-4 space-y-1">
          <li>Show this screen at PLU events or offices</li>
          <li>Anyone can scan the QR code to verify your membership</li>
          <li>Download the PDF to print or add to wallet</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={downloadPdf}
          disabled={downloading}
          className="flex items-center justify-center gap-2 py-3 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {downloading ? "Loading..." : "PDF"}
        </button>
        <button
          onClick={share}
          className="flex items-center justify-center gap-2 py-3 bg-ink-900 text-white font-bold rounded-xl hover:bg-ink-800"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>

      <button
        onClick={copyLink}
        className="w-full flex items-center justify-center gap-2 py-2.5 border border-ink-200 text-ink-700 font-bold rounded-xl hover:bg-ink-50 text-sm"
      >
        {copied ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
        {copied ? "Copied!" : "Copy verification link"}
      </button>
    </div>
  );
}