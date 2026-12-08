import { useState, useEffect } from "react";
import { Download, X, Smartphone, Share } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISSED_KEY = "plu_install_dismissed";

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [show, setShow] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Already installed as app?
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    setIsStandalone(standalone);
    if (standalone) return;

    // Dismissed before?
    if (localStorage.getItem(DISMISSED_KEY) === "1") return;

    // iOS detection (no beforeinstallprompt)
    const ua = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua) && !(window as any).MSStream;
    setIsIos(ios);
    if (ios) {
      const t = setTimeout(() => setShow(true), 4000);
      return () => clearTimeout(t);
    }

    // Android / Chrome / Edge
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, "1");
    setShow(false);
  }

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") {
      setShow(false);
      localStorage.setItem(DISMISSED_KEY, "1");
    }
  }

  if (!show || isStandalone) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[90] animate-fade-up">
      <div className="max-w-md mx-auto bg-ink-900 border border-plu-yellow/40 rounded-2xl shadow-2xl p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-plu-yellow flex items-center justify-center flex-shrink-0">
          <Smartphone className="w-5 h-5 text-ink-900" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-black text-white mb-0.5">Install PLU Mobi</p>
          <p className="text-[11px] text-white/60 leading-snug mb-2">
            {isIos
              ? "Tap Share, then 'Add to Home Screen' to install."
              : "Add PLU Mobi to your home screen for one-tap access."}
          </p>
          {isIos ? (
            <div className="flex items-center gap-1.5 text-[11px] text-plu-yellow font-bold">
              <Share className="w-3 h-3" /> Share → Add to Home Screen
            </div>
          ) : (
            <button
              onClick={install}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-plu-yellow text-ink-900 rounded-lg font-bold text-xs active:scale-95 transition"
            >
              <Download className="w-3 h-3" /> Install App
            </button>
          )}
        </div>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="p-1 text-white/40 hover:text-white transition flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}