import { PageLayout } from "../components/PageLayout";
import { Key, ShieldCheck, Smartphone } from "lucide-react";

export default function Passkey() {
  const passkeys = [
    { id: 1, device: "iPhone 15 Pro", created: "Oct 12, 2026", lastUsed: "Today", status: "Active" },
    { id: 2, device: "Windows Desktop", created: "Sep 5, 2026", lastUsed: "3 days ago", status: "Active" },
    { id: 3, device: "Samsung Galaxy S24", created: "Aug 1, 2026", lastUsed: "2 weeks ago", status: "Revoked" },
  ];

  return (
    <PageLayout
      title="Security & Passkeys"
      icon={<Key className="w-5 h-5" />}
      color="#10B981"
      data={passkeys}
      renderCard={(item) => (
        <div key={item.id} className="bg-[#121212] border border-[#27272A] rounded-2xl p-6 hover:border-[#10B981] transition-all">
          <div className="flex justify-between items-start mb-4">
            <Smartphone className="w-8 h-8 text-[#10B981]" />
            <span className={`px-2 py-1 rounded text-xs font-bold ${item.status === 'Active' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#71717A]/10 text-[#71717A]'}`}>{item.status}</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">{item.device}</h3>
          <p className="text-xs text-[#71717A]">Created: {item.created}</p>
          <p className="text-xs text-[#71717A]">Last used: {item.lastUsed}</p>
        </div>
      )}
    />
  );
}
