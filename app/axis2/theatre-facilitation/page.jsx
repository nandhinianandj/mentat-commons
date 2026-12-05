import React from 'react';

export default function TheatreFacilitation() {
  return (
    <div className="container max-w-3xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Theatre of the Oppressed &amp; Restorative Facilitation
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Workshops for restorative dialogue, conflict transformation, and community practice.
        </p>
      </header>

      <section className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          Forum theatre, legislative theatre, and participatory inquiry sessions for teams and civil society groups.
        </p>
        <div>
          <a className="cta text-sm" href="/contact">
            Inquire About Workshops →
          </a>
        </div>
      </section>
    </div>
  );
}
