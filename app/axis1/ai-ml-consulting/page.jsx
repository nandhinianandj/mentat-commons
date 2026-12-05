import React from 'react';

export default function AiMlConsulting() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          AI/ML &amp; Data Consulting — Bene Data Collective
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Architecture, strategy, and delivery for data-driven systems — built for startups, research organizations, NGOs, and policy teams.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">Engagement models</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">
          <li>Delivery + Architecture (3–12 months): end-to-end systems, pipelines, governance.</li>
          <li>Diagnostic + Advisory (2–8 weeks): rapid maturity assessment and roadmap.</li>
        </ul>
      </section>

      <div>
        <a className="cta text-sm" href="/contact">Request Diagnostic →</a>
      </div>
    </div>
  );
}
