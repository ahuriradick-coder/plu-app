import { PageLayout } from "../components/PageLayout";
import { ThumbsUp, UserPlus } from "lucide-react";

export default function Endorse() {
  const leaders = [
    { id: 1, name: "Alice Ochieng", role: "Chairperson Candidate", endorsements: 1245 },
    { id: 2, name: "Bob Kamya", role: "Secretary Candidate", endorsements: 890 },
    { id: 3, name: "Carol Namono", role: "Treasurer Candidate", endorsements: 760 },
  ];

  return (
    <PageLayout
      title="Endorse Leaders"
      icon={<ThumbsUp className="w-5 h-5" />}
      color="#8B5CF6"
      data={leaders}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#8B5CF6] transition-all text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6] font-bold text-xl mb-4">
            {item.name.charAt(0)}
          </div>
          <h3 className="text-lg font-bold text-white">{item.name}</h3>
          <p className="text-[#8B5CF6] text-sm font-bold mb-2">{item.role}</p>
          <p className="text-sm text-[#A1A1AA] mb-4">{item.endorsements.toLocaleString()} Endorsements</p>
          <button className="w-full py-2 bg-[#8B5CF6] text-white font-bold rounded-xl hover:bg-[#7C3AED] transition-colors flex items-center justify-center gap-2">
            <ThumbsUp className="w-4 h-4" /> Endorse
          </button>
        </div>
      )}
    />
  );
}
