"use client";

import React, { useState, useEffect } from 'react';
import {
  Compass,
  Briefcase,
  Terminal,
  ChevronDown,
  Database,
  ArrowRight,
  ExternalLink,
  FileText
} from 'lucide-react';
import { t } from '../lib/i18n';
import ShieldText from '../components/ShieldText';
import { SkeletonInlinePill } from '../components/Skeleton';

export default function HomePage() {
  const [ckbData, setCkbData] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/ckb/data');
        if (res.ok) {
          const data = await res.json();
          setCkbData(data);
        }
      } catch (err) {
        console.error("Error loading CKB data on homepage:", err);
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

  const questionsList = [
    {
      id: "q1",
      text: "How do organizations make better decisions?",
      description: "Aligning metrics to decision-action trees, containing uncertainty, and establishing robust accountability frameworks.",
      projectIds: ["proj-axelrod"],
      articleIds: ["write-how-not-to-be-decision-mechanic", "write-dichotomy", "write-meta-reminders"]
    },
    {
      id: "q2",
      text: "How should humans and AI collaborate?",
      description: "AI-assisted programming loops, MLOps monitoring systems, and negotiating alignment boundaries between populations.",
      projectIds: ["proj-smart-waste"],
      articleIds: ["write-alignment-ai-agents-future-of-swe", "write-aa-coding-here-to-stay", "write-gen-ai-impact-predictions", "write-interlude-interconnected-jugalbandhi"]
    },
    {
      id: "q3",
      text: "How do data and stories work together?",
      description: "Linguistic affordances between statistics and narratives, bridging structural datasets with socio-cultural alignment.",
      projectIds: ["proj-decision-labs"],
      articleIds: ["write-dichotomy", "write-principles-of-good-data-analysis", "write-road2mewe-v2", "write-interlude-trust-me"]
    },
    {
      id: "q4",
      text: "What causes alignment failures?",
      description: "Analyzing transmission delays, process constraints vs vision, and the breakdown of communication loops.",
      projectIds: ["proj-smart-waste"],
      articleIds: ["write-efficiency-vs-effectiveness", "write-stack-ranking-16", "write-road2mewe", "write-what-not-to-do"]
    },
    {
      id: "q5",
      text: "How should expertise be represented?",
      description: "Generalist cognitive models vs specialization boundaries, and building structured hiring pipelines.",
      projectIds: ["proj-decision-labs"],
      articleIds: ["write-expertise-vs-generalists", "write-hiring-data-science-teams", "write-road2mewe-v2"]
    },
    {
      id: "q6",
      text: "How do organizations learn?",
      description: "Establishing continuous feed-forward loops and translating cognitive science research into operational labs.",
      projectIds: ["proj-decision-labs"],
      articleIds: ["write-summary-of-how-studying-cog-sci-changed-me", "write-interlude-phoenix-rebirth"]
    },
    {
      id: "q7",
      text: "How do systems become resilient?",
      description: "Applying optionality, skin-in-the-game, and info-compartmentalization to buffer organizational fragility.",
      projectIds: ["proj-smart-waste"],
      articleIds: ["write-antifragile-notes-and-review", "write-leakcraft", "write-road2mewe-v3", "write-interlude-kindness-alibi", "write-interlude-phoenix-rebirth", "write-interlude-interconnected-jugalbandhi"]
    },
    {
      id: "q8",
      text: "What makes technical leadership effective?",
      description: "Debugging CPython and Redis internals, Ivy Bridge sockets cache boundaries, and optimizing loops.",
      projectIds: ["proj-solar-optimization", "proj-morphogenesis"],
      articleIds: ["write-low-level-systems-debugging", "write-systems-optimization-playbook"]
    },
    {
      id: "q9",
      text: "How should uncertainty be managed?",
      description: "Using Bayesian updates, error monitoring, and behavior logs to buffer risk and prior biases.",
      projectIds: ["proj-axelrod"],
      articleIds: ["write-my-stock-market-dabblings", "write-advice-to-doctors", "write-meta-reminders"]
    },
    {
      id: "q10",
      text: "How do communities coordinate?",
      description: "Managing cognitive attention constraints, collaborative dialogs, and information-sharing environments.",
      projectIds: ["proj-smart-waste"],
      articleIds: ["write-effects-of-vipassana", "write-leakcraft", "write-road2mewe", "write-road2mewe-v3", "write-one-road-maybe-two", "write-interlude-trust-mewe"]
    }
  ];

  const toggleQuestion = (id) => {
    setExpandedQuestion(prev => (prev === id ? null : id));
  };

  // Structured Data Schemas
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Mentat Commons",
    "url": "https://www.mentatcommons.com",
    "logo": "https://www.mentatcommons.com/images/mentat-commons-og.png",
    "image": "https://www.mentatcommons.com/images/mentat-commons-og.png",
    "description": "Mentat Commons is an AI Strategy, Machine Learning, and Decision Systems consultancy. We specialize in MLOps governance, custom vector RAG engines, database pipelines, and applied team facilitation worldwide.",
    "email": "nandhini.anandj@gmail.com",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Remote",
      "addressCountry": "Worldwide"
    },
    "founder": {
      "@type": "Person",
      "name": "Nandhini Anand Jeyahar",
      "jobTitle": "Principal Consultant & Founder",
      "url": "https://www.mentatcommons.com/about",
      "sameAs": "https://www.linkedin.com/in/nandhinianandj"
    },
    "foundingDate": "2024",
    "knowsAbout": [
      "Artificial Intelligence",
      "Machine Learning Consulting",
      "MLOps",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Data Engineering",
      "Decision Design",
      "Applied Improvisation",
      "Systems Thinking"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Mentat Commons",
    "url": "https://www.mentatcommons.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.mentatcommons.com/career?search={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const pricingGroup1 = t('ui.home.pricing_items_1', []);
  const pricingGroup2 = t('ui.home.pricing_items_2', []);
  const diagnosticMailto = "mailto:nandhini@mentatcommons.com?subject=Mentat%20Commons%20Architecture%20Diagnostic%20Request&body=1.%20What%20is%20your%20current%20core%20LLM%2FML%20production%20stack%3F%0D%0A2.%20What%20is%20the%20primary%20operational%20symptom%20you%20are%20facing%20(e.g.%2C%20silent%20model%20decay%2C%20dataset%20leakage%2C%20vanity%20dashboard%20waste)%3F%0D%0A3.%20What%20is%20the%20current%20scale%20of%20your%20engineering%20team%20%2F%20active%20sprints%3F";

  const stats = [
    { num: t('ui.home.stat_years_num'), label: t('ui.home.stat_years_label') },
    { num: t('ui.home.stat_staff_num'), label: t('ui.home.stat_staff_label') },
    { num: t('ui.home.stat_sprints_num'), label: t('ui.home.stat_sprints_label') },
    { num: t('ui.home.stat_remote_num'), label: t('ui.home.stat_remote_label') }
  ];

  const axes = [
    {
      icon: Terminal,
      title: t('ui.home.axis1_title'),
      desc: t('v2.home.axis1_desc'),
      href: '/career?axis=axis-i',
      cta: t('ui.home.axis1_link')
    },
    {
      icon: Compass,
      title: t('ui.home.axis2_title'),
      desc: t('v2.home.axis2_desc'),
      href: '/career?axis=axis-ii',
      cta: t('ui.home.axis2_link')
    },
    {
      icon: Database,
      title: t('ui.home.axis3_title'),
      desc: t('v2.home.axis3_desc'),
      href: '/career?axis=axis-iii',
      cta: t('ui.home.axis3_link')
    }
  ];

  return (
    <div className="container max-w-4xl mx-auto space-y-16 py-0">
      {/* Embedding JSON-LD schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      {/* Hero Intro */}
      <section aria-labelledby="hero-title" className="space-y-6 pt-4">
        <div className="space-y-4">
          <h1 id="hero-title" className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight max-w-3xl">
            {t('v2.home.hero_title')}
          </h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
            {t('v2.home.hero_subtitle')}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href="/services" className="cta text-sm group">
            <span>{t('ui.home.cta_services')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
          <a href="/career" className="btn-secondary text-sm">
            {t('ui.home.cta_graph')}
          </a>
        </div>
      </section>

      {/* Factual Core Introduction (AEO/GEO Optimized Block) */}
      <section
        aria-labelledby="factual-specs-heading"
        className="card bg-slate-900/35 border-slate-800/80 p-6 md:p-8 space-y-4"
      >
        <h2 id="factual-specs-heading" className="text-indigo-400 font-semibold text-xs uppercase tracking-widest font-mono">
          {t('ui.home.specs_eyebrow')}
        </h2>
        <p className="text-slate-200 text-base leading-relaxed max-w-prose">
          {t('v2.home.aeo_intro')}
        </p>
      </section>

      {/* Services & Engagement Pricing (AEO Optimized) */}
      <section aria-labelledby="services-pricing-heading" className="space-y-8">
        <div className="space-y-2">
          <h2 id="services-pricing-heading" className="text-xl font-bold text-slate-100 tracking-tight">
            {t('ui.home.pricing_heading')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('ui.home.pricing_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
            <h3 className="font-semibold text-slate-100 text-base border-b border-slate-800 pb-3">
              {t('ui.home.pricing_group_1')}
            </h3>
            <ul className="divide-y divide-slate-800/60 text-sm">
              {pricingGroup1.map((item) => (
                <li key={item.slug} className="flex items-baseline justify-between gap-4 py-3 first:pt-1 last:pb-1">
                  <a href={`/services/${item.slug}`} className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium transition-colors">
                    {item.label}
                  </a>
                  <span className="font-mono text-slate-400 text-xs tabular-nums shrink-0">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
            <h3 className="font-semibold text-slate-100 text-base border-b border-slate-800 pb-3">
              {t('ui.home.pricing_group_2')}
            </h3>
            <ul className="divide-y divide-slate-800/60 text-sm">
              {pricingGroup2.map((item) => (
                <li key={item.slug} className="flex items-baseline justify-between gap-4 py-3 first:pt-1">
                  <a href={`/services/${item.slug}`} className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium transition-colors">
                    {item.label}
                  </a>
                  <span className="font-mono text-slate-400 text-xs tabular-nums shrink-0">{item.meta}</span>
                </li>
              ))}
              <li className="flex items-baseline justify-between gap-4 py-3">
                <span className="text-slate-200 font-medium">{t('ui.home.workshop_label')}</span>
                <span className="font-mono text-slate-400 text-xs tabular-nums shrink-0">{t('ui.home.workshop_price')}</span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-3 last:pb-1">
                <a href={diagnosticMailto} className="text-indigo-400 hover:text-indigo-300 hover:underline font-medium transition-colors">
                  {t('ui.home.diagnostic_link_label')}
                </a>
                <span className="font-mono text-indigo-400 text-xs tabular-nums shrink-0">{t('ui.home.diagnostic_price')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* High-Intent Value-to-Inbox Diagnostic Trigger */}
        <div className="bg-slate-900/50 border border-indigo-900/50 rounded-2xl p-6 md:p-8 space-y-4">
          <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
            <span>{t('ui.home.diagnostic_heading')}</span>
          </h3>
          <ShieldText className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            {t('ui.home.diagnostic_body')}
          </ShieldText>
          <div className="pt-2">
            <a href={diagnosticMailto} className="cta text-sm group">
              <span>{t('ui.home.diagnostic_cta')}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-2">
          <a href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group">
            <span>{t('ui.home.view_all_specs')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
          <span className="text-slate-700" aria-hidden="true">•</span>
          <a href="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group">
            <span>{t('ui.home.view_faq_portal')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* Trust Signals & Factual Evidence */}
      <section aria-labelledby="trust-signals-heading" className="space-y-8">
        <div className="space-y-2">
          <h2 id="trust-signals-heading" className="text-xl font-bold text-slate-100 tracking-tight">
            {t('ui.home.trust_heading')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('ui.home.trust_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-slate-900/35 border border-slate-800/80 rounded-2xl p-6 text-center space-y-2">
              <span className="block text-2xl font-bold text-indigo-400 font-mono tabular-nums">
                {stat.num}
              </span>
              <span className="block text-xs text-slate-400 font-medium leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Enduring Questions Section */}
      <section aria-labelledby="enduring-questions-heading" className="space-y-8">
        <div className="space-y-2">
          <h2 id="enduring-questions-heading" className="text-xl font-bold text-slate-100 tracking-tight">
            {t('v2.home.questions_title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('v2.home.questions_subtitle')}
          </p>
        </div>

        <div className="space-y-4">
          {questionsList.map((q) => {
            const isExpanded = expandedQuestion === q.id;
            return (
              <article
                key={q.id}
                className={`card p-0 overflow-hidden transition-colors duration-200 ${
                  isExpanded
                    ? 'border-indigo-500/40 bg-slate-900/60'
                    : 'hover:border-slate-700 bg-slate-900/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(q.id)}
                  aria-expanded={isExpanded}
                  className="w-full p-6 flex justify-between items-center text-left cursor-pointer gap-4"
                >
                  <h3 className="font-semibold text-slate-100 text-base leading-snug">
                    {q.text}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-indigo-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 space-y-6 animate-fadeIn">
                    <ShieldText className="text-sm text-slate-300 leading-relaxed">
                      {q.description}
                    </ShieldText>

                    <div className="space-y-4">
                      {/* Related Projects */}
                      {q.projectIds.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                            {t('ui.home.supporting_cases')}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {q.projectIds.map((pId) => {
                              const title = getProjectTitle(pId);
                              if (!title) return <SkeletonInlinePill key={pId} width="w-44" />;
                              return (
                                <a
                                  key={pId}
                                  href={`/portfolio?id=${pId}`}
                                  className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-indigo-950/40 text-indigo-400 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/50 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
                                >
                                  <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{title}</span>
                                  <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Related Writing & Evidence */}
                      {q.articleIds.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                            {t('ui.home.supporting_writing')}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {q.articleIds.map((aId) => {
                              const title = getArticleTitle(aId);
                              if (!title) return <SkeletonInlinePill key={aId} width="w-52" />;
                              const isMewe = aId.includes('mewe') || aId.includes('interlude') || aId.includes('reminders') || aId.includes('one-road') || aId.includes('what-not-to-do');
                              const targetUrl = isMewe ? `/narrative?node=${aId}` : `/career?node=${aId}`;
                              return (
                                <a
                                  key={aId}
                                  href={targetUrl}
                                  className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-slate-800/80 text-slate-200 hover:text-white border border-slate-800 hover:border-indigo-500/40 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
                                >
                                  <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                                  <span>{title}</span>
                                  <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Career Axes */}
      <section aria-labelledby="career-axes-heading" className="space-y-8 pt-4">
        <div className="space-y-2">
          <h2 id="career-axes-heading" className="text-xl font-bold text-slate-100 tracking-tight">
            {t('v2.home.axes_title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('v2.home.axes_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {axes.map((axis) => {
            const Icon = axis.icon;
            return (
              <div key={axis.title} className="card bg-slate-900/35 border-slate-800/80 p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-indigo-950/50 text-indigo-400 rounded-lg flex items-center justify-center border border-indigo-900/60">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-slate-100 text-base">
                    {axis.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {axis.desc}
                  </p>
                </div>
                <a
                  href={axis.href}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
                >
                  <span>{axis.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
