import { PageLayout } from "../components/PageLayout";
import { Camera, Upload, CheckCircle2 } from "lucide-react";

export default function SewaSelfie() {
  const uploads = [
    { id: 1, title: "Community Cleanup", date: "Dec 8, 2026", status: "Approved", points: "+50 pts" },
    { id: 2, title: "Voter Education Drive", date: "Dec 5, 2026", status: "Pending", points: "+50 pts" },
    { id: 3, title: "Blood Donation Drive", date: "Dec 2, 2026", status: "Approved", points: "+50 pts" },
  ];

  return (
    <PageLayout
      title="Sewa Selfie Verification"
      icon={<Camera className="w-5 h-5" />}
      color="#F59E0B"
      data={uploads}
      onAddNew={() => alert("Upload Photo")}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#F59E0B] transition-all">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-[#F59E0B]/10">
              <Camera className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Approved' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#F59E0B]/10 text-[#F59E0B]'}`}>{item.status}</span>
          </div>
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          <p className="text-sm text-[#A1A1AA] mb-1">{item.date}</p>
          <p className="text-sm font-bold text-[#10B981]">{item.points}</p>
        </div>
      )}
    />
  );
}
