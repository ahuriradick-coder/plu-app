import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HelpCircle, ArrowLeft, ChevronDown } from "lucide-react";

export default function FAQ() {
  const navigate = useNavigate();
  const [openId, setOpenId] = useState<number | null>(null);
  const faqs = [
    { id: 1, q: "How do I get my PC number?", a: "Your PC number is generated automatically upon registration and verification." },
    { id: 2, q: "Is my data safe?", a: "Yes. We use strict encryption and comply with the Uganda DPPA 2019 data protection act." },
    { id: 3, q: "Can I report anonymously?", a: "Yes, our corruption reporting tool allows fully anonymous submissions." },
  ];

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 bg-[#16181c] rounded-full border border-[#333333] hover:bg-[#2f3336]"><ArrowLeft className="w-5 h-5 text-white" /></button>
        <HelpCircle className="w-6 h-6 text-[#7856ff]" />
        <h1 className="text-2xl font-extrabold text-white">FAQ</h1>
      </div>
      <div className="space-y-4">
        {faqs.map(faq => (
          <div key={faq.id} className="bg-[#16181c] border border-[#333333] rounded-xl overflow-hidden">
            <button onClick={() => setOpenId(openId === faq.id ? null : faq.id)} className="w-full flex items-center justify-between p-5 text-left hover:bg-[#2f3336] transition-colors">
              <span className="font-bold text-white">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-[#71767b] transition-transform ${openId === faq.id ? 'rotate-180' : ''}`} />
            </button>
            {openId === faq.id && (
              <div className="p-5 pt-0 text-[#d7dbdc] text-sm border-t border-[#333333]">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
