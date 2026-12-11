import { PageLayout } from "../components/PageLayout";
import { Heart, Download } from "lucide-react";

export default function Donations() {
  const transactions = [
    { id: 1, donor: "Anonymous", amount: "UGX 500,000", date: "Today, 09:41 AM" },
    { id: 2, donor: "John Doe", amount: "UGX 50,000", date: "Yesterday" },
    { id: 3, donor: "Jane Smith", amount: "UGX 20,000", date: "2 days ago" },
  ];

  return (
    <PageLayout
      title="Donations"
      icon={<Heart className="w-5 h-5" />}
      color="#008A05"
      data={transactions}
      onExport={() => alert("Exporting Donations...")}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#008A05] transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-[#008A05]/10">
              <Heart className="w-6 h-6 text-[#008A05]" />
            </div>
            <Download className="w-5 h-5 text-[#71717A]" />
          </div>
          <p className="text-sm text-[#A1A1AA]">{item.donor}</p>
          <p className="text-2xl font-extrabold text-white mt-1">{item.amount}</p>
          <p className="text-xs text-[#71717A] mt-2">{item.date}</p>
        </div>
      )}
    />
  );
}

