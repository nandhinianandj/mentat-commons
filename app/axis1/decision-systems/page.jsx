import React from 'react';

export default function DecisionSystems() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Decision Systems &amp; Organizational Design
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Blending data diagnostics with facilitation to make organizational reasoning legible and adaptive.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">Offerings</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">
          <li>Decision audits &amp; redesign</li>
          <li>Systems mapping &amp; feedback loop modeling</li>
          <li>Collaborative governance workshops</li>
        </ul>
      </section>
    </div>
  );
}
