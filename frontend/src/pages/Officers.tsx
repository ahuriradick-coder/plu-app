import { PageLayout } from "../components/PageLayout";
import { Users, Mail, Phone } from "lucide-react";

export default function Officers() {
  const officers = [
    { id: 1, name: "Alice Ochieng", role: "Regional Coordinator", region: "Central", phone: "+256 700 111 222" },
    { id: 2, name: "Bob Kamya", role: "District Officer", region: "Eastern", phone: "+256 700 333 444" },
    { id: 3, name: "Carol Namono", role: "District Officer", region: "Northern", phone: "+256 700 555 666" },
  ];

  return (
    <PageLayout
      title="Officers"
      icon={<Users className="w-5 h-5" />}
      color="#8B5CF6"
      data={officers}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#8B5CF6] transition-all text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6] font-bold text-xl mb-4">
            {item.name.charAt(0)}
          </div>
          <h3 className="text-lg font-bold text-white">{item.name}</h3>
          <p className="text-[#8B5CF6] text-sm font-bold mb-1">{item.role}</p>
          <p className="text-[#A1A1AA] text-xs mb-4">{item.region} Region</p>
          <div className="flex justify-center gap-2">
            <button className="p-2 bg-[#1E1E1E] rounded-full text-[#A1A1AA] hover:text-white transition-colors"><Phone className="w-4 h-4" /></button>
            <button className="p-2 bg-[#1E1E1E] rounded-full text-[#A1A1AA] hover:text-white transition-colors"><Mail className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    />
  );
}
