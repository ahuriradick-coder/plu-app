import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { AlertTriangle, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function Report() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <PageHeader title="Report Submitted" description="Thank you for your courage">
        <div className="flex flex-col items-center justify-center p-8 text-center mt-10">
          <CheckCircle2 size={64} color="#10B981" className="mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-text">Report Received</h2>
          <p className="text-muted mb-8">Your report has been securely submitted to the integrity committee.</p>
          <div className="bg-surface-alt p-4 rounded-xl mb-8 border border-border w-full max-w-sm">
            <p className="text-xs text-muted mb-1 font-bold">YOUR CASE NUMBER</p>
            <p className="text-xl font-mono font-bold text-text">PLU-CORR-8924</p>
          </div>
          <button onClick={() => navigate("/corruption/track")} className="w-full max-w-sm py-4 bg-[#E5B800] text-black font-bold rounded-xl mb-3">Track this Report</button>
          <button onClick={() => navigate("/dashboard")} className="w-full max-w-sm py-4 bg-surface border border-border text-text font-bold rounded-xl">Return to Dashboard</button>
        </div>
      </PageHeader>
    );
  }

  return (
    <PageHeader title="Report Corruption" description="Your identity is 100% protected">
      <div className="p-4 max-w-md mx-auto pb-28">
        <div className="flex gap-3 bg-red-50 p-4 rounded-xl mb-6 border border-red-200">
          <ShieldAlert size={24} color="#E60012" className="shrink-0" />
          <p className="text-sm text-red-800">This report is anonymous. Your name and PC number will not be attached to this submission.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-muted mb-1">TYPE OF CORRUPTION</label>
            <select className="w-full p-4 rounded-xl border border-border bg-surface text-text focus:outline-none focus:border-accent">
              <option>Select a category...</option>
              <option>Bribery</option>
              <option>Embezzlement</option>
              <option>Abuse of Power</option>
              <option>Nepotism</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-muted mb-1">LOCATION (DISTRICT)</label>
            <input type="text" placeholder="e.g. Kampala" className="w-full p-4 rounded-xl border border-border bg-surface text-text focus:outline-none focus:border-accent" />
          </div>
          <div>
            <label className="block text-xs font-bold text-muted mb-1">DESCRIPTION</label>
            <textarea rows={5} placeholder="Please provide as much detail as possible..." className="w-full p-4 rounded-xl border border-border bg-surface text-text focus:outline-none focus:border-accent"></textarea>
          </div>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-surface-alt">
            <AlertTriangle size={24} className="mx-auto mb-2 text-muted" />
            <p className="text-sm text-muted">Tap to upload evidence (photos/videos)</p>
          </div>
          <button type="submit" className="w-full py-4 mt-2 bg-[#E60012] text-white font-bold rounded-xl shadow-lg">Submit Encrypted Report</button>
        </form>
      </div>
    </PageHeader>
  );
}
