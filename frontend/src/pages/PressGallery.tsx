import { PageLayout } from "../components/PageLayout";
import { Image, Calendar } from "lucide-react";

export default function PressGallery() {
  const galleries = [
    { id: 1, title: "National Delegates Conference", date: "Nov 20, 2026", photos: 45 },
    { id: 2, title: "Kampala Youth Rally", date: "Nov 10, 2026", photos: 32 },
    { id: 3, title: "Launch of PLU Digital Membership", date: "Oct 25, 2026", photos: 18 },
  ];

  return (
    <PageLayout
      title="Press Gallery"
      icon={<Image className="w-5 h-5" />}
      color="#3B82F6"
      data={galleries}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#3B82F6] transition-all group cursor-pointer">
          <div className="w-full h-32 bg-[#1E1E1E] rounded-xl mb-4 flex items-center justify-center">
            <Image className="w-10 h-10 text-[#3B82F6] opacity-50 group-hover:opacity-100 transition-opacity" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
          <div className="flex justify-between items-center text-sm text-[#A1A1AA]">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {item.date}</span>
            <span className="text-[#3B82F6] font-bold">{item.photos} Photos</span>
          </div>
        </div>
      )}
    />
  );
}
