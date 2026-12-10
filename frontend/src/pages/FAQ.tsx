const FAQS = [
  { q: "What is PLU?", a: "Patriotic League of Uganda — a citizen movement for accountability and unity." },
  { q: "How do I join?", a: "Register on the site, verify your phone, then get endorsed by a member." },
  { q: "Is my data safe?", a: "Yes — we follow Uganda's Data Protection Act; see the Privacy page." },
  { q: "How are officers elected?", a: "Through member endorsements and admin review." },
  { q: "How do I report corruption?", a: "Use the Report page — reports are confidential and tracked." },
];
export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <details key={i} className="border rounded-lg p-4">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="mt-2 text-gray-600">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}