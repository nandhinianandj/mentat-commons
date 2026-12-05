import React from 'react';
import ShieldText from '../../components/ShieldText';

export default function Axis2Page() {
  return (
    <div className="container max-w-4xl mx-auto space-y-8 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          Axis II — Mentat Theatre
        </h1>
        <ShieldText className="text-base text-slate-300 leading-relaxed max-w-2xl">
          Using story, theatre, and improv for cultural transformation, restorative practices, and learning design.
        </ShieldText>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-slate-900/30 border-slate-800/80 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-100">Writing</h2>
            <ShieldText className="text-sm text-slate-300 leading-relaxed">
              Fiction &amp; non-fiction as inquiry — internal WordPress journal and commissioned essays.
            </ShieldText>
          </div>
          <div>
            <a className="cta text-sm" href="/axis2/writing">Read →</a>
          </div>
        </div>

        <div className="card bg-slate-900/30 border-t-2 border-t-indigo-500 border-slate-800/80 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-100">Theatre of the Oppressed</h2>
            <ShieldText className="text-sm text-slate-300 leading-relaxed">
              Workshops for restorative dialogue, conflict transformation, and community practice.
            </ShieldText>
          </div>
          <div>
            <a className="cta text-sm" href="/axis2/theatre-facilitation">Read →</a>
          </div>
        </div>

        <div className="card bg-slate-900/30 border-slate-800/80 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-slate-100">Applied Improv</h2>
            <ShieldText className="text-sm text-slate-300 leading-relaxed">
              Corporate and organizational modules to build adaptability and creative collaboration.
            </ShieldText>
          </div>
          <div>
            <a className="cta text-sm" href="/axis2/applied-improv">Read →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
