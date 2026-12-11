import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { ShieldAlert, Upload, MapPin, CheckCircle2, AlertTriangle } from "lucide-react";

export default function Report() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [anonymous, setAnonymous] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <PageHeader title="Report Submitted" description="Case Number Generated">
        <div className="flex flex-col items-center justify-center p-8 text-center mt-10 max-w-md mx-auto">
          <CheckCircle2 size={72} color="#10B981" className="mb-6" />
          <h2 className="text-2xl font-black text-gray-900 mb-2">Report Secured</h2>
          <p className="text-gray-500 mb-8">Your report has been encrypted and submitted to the PLU Integrity Committee.</p>
          
          <div className="bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-200 w-full">
            <p className="text-xs text-gray-500 font-bold tracking-widest mb-2 uppercase">Your Tracking ID</p>
            <p className="text-3xl font-mono font-black text-gray-900 tracking-wider">PLU-CORR-8924</p>
          </div>

          <button onClick={() => navigate("/corruption/track")} className="w-full py-4 bg-[#E5B800] text-black font-bold rounded-xl mb-3">Track this Report</button>
          <button onClick={() => navigate("/dashboard")} className="w-full py-4 bg-gray-100 text-gray-900 font-bold rounded-xl">Return to Home</button>
        </div>
      </PageHeader>
    );
  }

  return (
    <PageHeader title="Report Corruption" description="Secure & Anonymous">
      <div className="p-4 max-w-md mx-auto pb-32">
        
        {/* Progress Bar */}
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 flex-1 rounded-full ${step >= s ? 'bg-red-600' : 'bg-gray-200'}`} />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          {step === 1 && (
            <div className="flex flex-col gap-5 animate-fade-in-up">
              <div className="flex gap-3 bg-red-50 p-4 rounded-xl border border-red-100">
                <ShieldAlert size={28} color="#DC2626" className="shrink-0" />
                <p className="text-sm text-red-900 font-medium">Your identity is 100% protected. All reports are encrypted and IP addresses are not logged.</p>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Type of Corruption</label>
                <select className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-red-500 appearance-none font-medium">
                  <option>Select Category...</option>
                  <option>Bribery / Kickbacks</option>
                  <option>Embezzlement of Funds</option>
                  <option>Abuse of Office</option>
                  <option>Nepotism / Tribalism</option>
                  <option>Ghost Workers</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="text" placeholder="e.g. Kampala, Central Division" className="w-full pl-12 pr-4 p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-red-500" />
                </div>
              </div>

              <button type="button" onClick={() => setStep(2)} className="w-full py-4 bg-red-600 text-white font-bold rounded-xl mt-2">NEXT: DETAILS</button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5 animate-fade-in-up">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">What happened?</label>
                <textarea rows={6} placeholder="Provide as much detail as possible (who, what, when, where)." className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-red-500"></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Attach Evidence (Photos/Videos)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-sm font-bold text-gray-700">Tap to upload files</p>
                  <p className="text-xs text-gray-500 mt-1">Max size: 10MB per file</p>
                </div>
              </div>

              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 py-4 bg-gray-100 text-gray-900 font-bold rounded-xl">Back</button>
                <button type="button" onClick={() => setStep(3)} className="w-2/3 py-4 bg-red-600 text-white font-bold rounded-xl">NEXT: REVIEW</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5 animate-fade-in-up">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h3 className="text-sm font-bold text-gray-900 mb-2">Review your Report</h3>
                <p className="text-xs text-gray-500 leading-relaxed">Please confirm that all details are accurate. Once submitted, this report cannot be edited.</p>
              </div>

              <label className="flex items-center gap-3 p-4 bg-white border border-gray-200 rounded-xl cursor-pointer">
                <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="w-5 h-5 rounded text-red-600 focus:ring-red-500" />
                <div>
                  <p className="text-sm font-bold text-gray-900">Submit Anonymously</p>
                  <p className="text-xs text-gray-500">Highly recommended for your safety.</p>
                </div>
              </label>

              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setStep(2)} className="w-1/3 py-4 bg-gray-100 text-gray-900 font-bold rounded-xl">Back</button>
                <button type="submit" className="w-2/3 py-4 bg-red-600 text-white font-black rounded-xl shadow-lg shadow-red-600/30">SUBMIT SECURELY</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </PageHeader>
  );
}
