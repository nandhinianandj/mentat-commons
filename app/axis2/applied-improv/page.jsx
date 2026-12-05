import React from 'react';

export default function AppliedImprov() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Applied Improv for Teams &amp; Learning
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Improvisation training for adaptability, creative collaboration, and psychological safety in teams.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6">
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">
          <li>Corporate learning modules</li>
          <li>Leadership &amp; adaptability workshops</li>
          <li>Learning design experiments</li>
        </ul>
      </section>
    </div>
  );
}
