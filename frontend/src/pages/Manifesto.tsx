import { PageLayout } from "../components/PageLayout";
import { BookOpen, ChevronRight } from "lucide-react";

export default function Manifesto() {
  const chapters = [
    { id: 1, title: "Chapter 1: The Foundation", desc: "Building a united and prosperous Uganda." },
    { id: 2, title: "Chapter 2: Economic Growth", desc: "Empowering local businesses and agriculture." },
    { id: 3, title: "Chapter 3: Social Welfare", desc: "Accessible healthcare and education for all." },
  ];

  return (
    <PageLayout
      title="PLU Manifesto"
      icon={<BookOpen className="w-5 h-5" />}
      color="#FFD400"
      data={chapters}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#FFD400] transition-all group cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFD400]/10 flex items-center justify-center text-[#FFD400] font-extrabold text-xl">
              {item.id}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white group-hover:text-[#FFD400] transition-colors">{item.title}</h3>
              <p className="text-[#A1A1AA] text-sm">{item.desc}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#71717A] group-hover:text-[#FFD400] transition-colors" />
          </div>
        </div>
      )}
    />
  );
}
