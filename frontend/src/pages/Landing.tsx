import { Link } from "react-router-dom";
import { StatsBar } from "../components/StatsBar";

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-12 text-center">
        <div className="inline-flex items-center gap-2 badge badge-brand mb-4">
          <span>🏛️</span>
          <span>Patriotic League of Uganda</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Real accountability.
          <br />
          <span className="text-brand-600 dark:text-brand-400">Built for every Ugandan.</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
          Verify members, report corruption, track progress — all in one place.
          Open, transparent, and secure.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/login" className="btn-primary text-base px-6 py-3">
            Get started →
          </Link>
          <Link to="/docs" className="btn-secondary text-base px-6 py-3">
            Learn more
          </Link>
        </div>
      </section>

      {/* Live stats */}
      <section className="max-w-3xl mx-auto px-4 pb-12">
        <StatsBar />
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Everything you need</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: "🔍", title: "Verify members", text: "Check any member's PC/PO status instantly." },
            { icon: "📝", title: "Report corruption", text: "File a report in 5 easy steps with evidence." },
            { icon: "📊", title: "Track progress", text: "Follow your report's status transparently." },
          ].map(f => (
            <div key={f.title} className="card card-hover">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold mb-1">{f.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-700 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>© 2026 Patriotic League of Uganda. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <Link to="/docs" className="hover:text-brand-600">Docs</Link>
          <Link to="/faq" className="hover:text-brand-600">FAQ</Link>
          <Link to="/stats" className="hover:text-brand-600">Stats</Link>
        </div>
      </footer>
    </div>
  );
}