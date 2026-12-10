import { PageLayout } from "../components/PageLayout";
import { Bell, CheckCircle2 } from "lucide-react";

export default function Notifications() {
  const notifications = [
    { id: 1, title: "Welcome to PLU Mobi", message: "Your account has been successfully verified.", time: "2m ago", read: false },
    { id: 2, title: "New Event Near You", message: "Kampala National Rally is happening this weekend.", time: "1h ago", read: false },
    { id: 3, title: "Membership Confirmed", message: "Your digital membership card is ready to download.", time: "1d ago", read: true },
  ];

  return (
    <PageLayout
      title="Notifications"
      icon={<Bell className="w-5 h-5" />}
      color="#3B82F6"
      data={notifications}
      renderCard={(item) => (
        <div key={item.id} className={`bg-[#121212] border ${item.read ? 'border-[#27272A]' : 'border-[#3B82F6]/50'} rounded-2xl p-6 transition-all`}>
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${item.read ? 'bg-[#1E1E1E] text-[#71717A]' : 'bg-[#3B82F6]/10 text-[#3B82F6]'}`}>
                <Bell className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-white">{item.title}</h3>
            </div>
            <span className="text-xs text-[#71717A]">{item.time}</span>
          </div>
          <p className="text-sm text-[#A1A1AA] mt-2 pl-11">{item.message}</p>
        </div>
      )}
    />
  );
}
