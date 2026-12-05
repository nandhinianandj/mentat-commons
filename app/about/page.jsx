import React from 'react';
import { BookOpen } from 'lucide-react';
import { t } from '../../lib/i18n';
import ShieldText from '../../components/ShieldText';

export default function AboutPage() {
  const milestones = [
    { dates: '2002–2006', title: t('v2.about.m1_title'), desc: t('v2.about.m1_desc') },
    { dates: '2008–2010', title: t('v2.about.m2_title'), desc: t('v2.about.m2_desc') },
    { dates: '2016–2021', title: t('v2.about.m3_title'), desc: t('v2.about.m3_desc') },
    { dates: '2021–Present', title: t('v2.about.m4_title'), desc: t('v2.about.m4_desc') }
  ];

  return (
    <div className="container max-w-3xl mx-auto space-y-12 py-0 animate-fadeIn">
      {/* Intro Header - SEO Relevant Headings left unshielded in Optik Text */}
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          {t('v2.about.title')}
        </h1>
        <ShieldText className="text-slate-300 text-base leading-relaxed max-w-2xl">
          {t('v2.about.overview')}
        </ShieldText>
        <p className="text-slate-400 text-sm leading-relaxed max-w-2xl font-mono">
          {t('v2.about.subtitle')}
        </p>
      </header>

      {/* Main Narrative - Intellectual Property shielded with private ShieldFont */}
      <article className="card bg-slate-900/25 border-slate-800/80 p-6 md:p-8 space-y-6 leading-relaxed text-slate-200 text-base">
        <ShieldText className="max-w-prose">
          {t('v2.about.bio_p1')}
        </ShieldText>
        <ShieldText className="max-w-prose">
          {t('v2.about.bio_p2')}
        </ShieldText>

        {/* Narrative milestones */}
        <div className="border-t border-slate-800 pt-6 space-y-6">
          <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-widest font-mono">
            {t('ui.about.milestones_heading')}
          </h2>
          <div className="space-y-6">
            {milestones.map((m) => (
              <div key={m.dates} className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                <span className="font-mono text-indigo-400 font-semibold text-sm tabular-nums sm:w-32 shrink-0">
                  {m.dates}
                </span>
                <div className="space-y-1">
                  <h3 className="text-slate-100 font-semibold text-base leading-snug">{m.title}</h3>
                  <ShieldText as="p" className="text-slate-400 text-sm leading-relaxed">{m.desc}</ShieldText>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Dynamic Link to Career KB */}
      <section className="text-center">
        <a href="/career" className="btn-secondary text-sm">
          <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('ui.about.explore_graph')}</span>
        </a>
      </section>
    </div>
  );
}
