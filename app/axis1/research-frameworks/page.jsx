import React from 'react';

export default function ResearchFrameworks() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Research &amp; Thought Leadership — Desert Intelligence
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Living research programs: the Sietch Protocol, Six Axes of Control, and frameworks for collaborative decision-making.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">Current directions</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">
          <li>Six Axes of Control</li>
          <li>One Ritual Map</li>
          <li>Consensus building &amp; negotiation frameworks</li>
        </ul>
      </section>
    </div>
  );
}
