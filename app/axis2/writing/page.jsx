import React from 'react';

export default function Writing() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Writing — Fiction &amp; Non-Fiction
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Writing-as-thinking: essays, speculative fiction, and talks exploring systems, trauma, and political imagination.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          Selected posts live on the internal WordPress journal. For commissions and talks, contact via the contact page.
        </p>
        <div>
          <a className="cta text-sm" href="https://softwaremechanic.wordpress.com" target="_blank" rel="noopener noreferrer">
            WordPress Journal →
          </a>
        </div>
      </section>
    </div>
  );
}
