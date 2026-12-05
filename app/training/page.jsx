"use client";

import React, { useState, useEffect } from 'react';
import { Terminal, ArrowRight, ExternalLink, ShieldCheck, HeartHandshake, Briefcase, FileText } from 'lucide-react';
import { t } from '../../lib/i18n';
import ShieldText from '../../components/ShieldText';
import { SkeletonInlinePill } from '../../components/Skeleton';

export default function ConsultingPage() {
  const [ckbData, setCkbData] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/ckb/data');
        if (res.ok) {
          const data = await res.json();
          setCkbData(data);
        }
      } catch (err) {
        console.error("Error loading CKB data in consulting:", err);
      }
    }
    loadData();
  }, []);

  const getProjectTitle = (id) => {
    if (!ckbData || !ckbData.projects) return null;
    const p = ckbData.projects.find(proj => proj.id === id);
    return p ? p.title : id;
  };

  const getArticleTitle = (id) => {
    if (!ckbData || !ckbData.writing) return null;
    let found = null;
    Object.values(ckbData.writing).forEach(list => {
      const art = list.find(w => w.id === id || w.id === `write-${id}`);
      if (art) found = art.title;
    });
    return found || id;
  };

  const services = [
    {
      id: "srv-tech",
      title: t('v2.consulting.service1_title'),
      description: t('v2.consulting.service1_desc'),
      icon: Terminal,
      problems: [
        "ML pipelines that fail silently due to data dependency loops rather than compiler bugs.",
        "Resource-constrained hardware requiring extreme model pruning and edge-based quantization.",
        "Silent patient-data leakage in medical training sets leading to exaggerated model accuracy claims."
      ],
      projectIds: ["proj-smart-waste", "proj-solar-optimization"],
      articleIds: ["write-technical-debt-in-ml-models", "write-low-level-systems-debugging", "write-systems-optimization-playbook", "write-hiring-data-science-teams"]
    },
    {
      id: "srv-decision",
      title: t('v2.consulting.service2_title'),
      description: t('v2.consulting.service2_desc'),
      icon: ShieldCheck,
      problems: [
        "Engineering teams wasting months building complex analytics dashboards for unconstrained decision nodes.",
        "Misaligned employee performance incentives driven by statistical misapplication of normal distribution curves.",
        "Individual trading and forecasting biases deforming system design priors."
      ],
      projectIds: ["proj-axelrod"],
      articleIds: ["write-how-not-to-be-decision-mechanic", "write-dichotomy", "write-my-stock-market-dabblings", "write-principles-of-good-data-analysis"]
    },
    {
      id: "srv-human",
      title: t('v2.consulting.service3_title'),
      description: t('v2.consulting.service3_desc'),
      icon: HeartHandshake,
      problems: [
        "Vision transmission failures where managers enforce rigid templates that violate organizational intent.",
        "Layperson-expert communication gaps leading to diagnostic, scoping, and scheduling errors.",
        "Information overload eroding private thinking spaces and collapsing team psychological safety."
      ],
      projectIds: ["proj-decision-labs"],
      articleIds: ["write-efficiency-vs-effectiveness", "write-effects-of-vipassana", "write-leakcraft"]
    }
  ];

  return (
    <div className="container max-w-4xl mx-auto space-y-12 py-0">
      {/* Header with Answer-First Summary */}
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight leading-tight">
          {t('v2.consulting.title')}
        </h1>
        <ShieldText className="text-slate-300 text-base max-w-2xl leading-relaxed">
          {t('ui.consulting.intro_summary')}
        </ShieldText>
        <p className="text-slate-400 text-sm max-w-2xl leading-relaxed font-mono">
          {t('v2.consulting.subtitle')}
        </p>
      </header>

      {/* Services Grid */}
      <section aria-labelledby="consulting-services-heading" className="space-y-8">
        <h2 id="consulting-services-heading" className="sr-only">
          {t('ui.consulting.sr_heading')}
        </h2>
        {services.map((srv) => {
          const Icon = srv.icon;
          return (
            <article key={srv.id} className="card bg-slate-900/25 border-slate-800/80 p-6 md:p-8 space-y-6">
              {/* Header block with optical icon alignment */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-950/50 text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-900/60 shrink-0">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100 leading-snug">
                    {srv.title}
                  </h3>
                  <ShieldText className="text-sm text-slate-300 leading-relaxed">
                    {srv.description}
                  </ShieldText>
                </div>
              </div>

              {/* Problems list */}
              <div className="space-y-3 pt-2">
                <span className="text-xs text-indigo-400 font-semibold uppercase tracking-widest block font-mono">
                  {t('ui.consulting.problems_heading')}
                </span>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {srv.problems.map((prob, idx) => (
                    <li
                      key={idx}
                      className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 text-sm text-slate-300 leading-relaxed flex gap-3 items-start"
                    >
                      <span className="h-5 flex items-center text-indigo-400 font-bold shrink-0" aria-hidden="true">•</span>
                      <ShieldText as="span">{prob}</ShieldText>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interconnected Evidence Section */}
              <div className="pt-6 border-t border-slate-800/80 space-y-4">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                  {t('ui.consulting.evidence_heading')}
                </span>

                <div className="space-y-3">
                  {/* Supporting case studies */}
                  {srv.projectIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2">
                        {t('ui.consulting.case_studies_label')}
                      </span>
                      {srv.projectIds.map(pId => {
                        const title = getProjectTitle(pId);
                        if (!title) return <SkeletonInlinePill key={pId} width="w-40" />;
                        return (
                          <a
                            key={pId}
                            href={`/portfolio?id=${pId}`}
                            className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-indigo-950/40 text-indigo-400 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/50 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                          >
                            <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{title}</span>
                            <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  )}

                  {/* Supporting research notes */}
                  {srv.articleIds.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2">
                        {t('ui.consulting.research_label')}
                      </span>
                      {srv.articleIds.map(aId => {
                        const title = getArticleTitle(aId);
                        if (!title) return <SkeletonInlinePill key={aId} width="w-48" />;
                        return (
                          <a
                            key={aId}
                            href={`/career?node=${aId}`}
                            className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-slate-800/80 text-slate-200 hover:text-white border border-slate-800 hover:border-indigo-500/40 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                            <span>{title}</span>
                            <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* CTA Footer */}
      <section className="card bg-slate-900/40 border-indigo-900/40 text-center p-8 space-y-4 max-w-2xl mx-auto">
        <h2 className="text-lg font-bold text-slate-100">{t('ui.consulting.footer_title')}</h2>
        <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
          {t('ui.consulting.footer_desc')}
        </p>
        <div className="pt-2">
          <a href="/contact" className="cta text-sm group">
            <span>{t('ui.consulting.footer_cta')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
