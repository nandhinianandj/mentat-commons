"use client";

import React, { useState, useEffect } from 'react';
import { BookOpen, Info, ChevronDown, ExternalLink, FileText, Briefcase } from 'lucide-react';
import { t } from '../../lib/i18n';
import ShieldText from '../../components/ShieldText';
import EmptyState from '../../components/EmptyState';
import { SkeletonAccordionList } from '../../components/Skeleton';

export default function SpeculativeResearchPage() {
  const [ckbData, setCkbData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedChapterId, setExpandedChapterId] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/ckb/data');
        if (res.ok) {
          const data = await res.json();
          setCkbData(data);

          if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const node = params.get('node') || params.get('id');
            if (node && (node.includes('mewe') || node.includes('interlude') || node.includes('reminders') || node.includes('one-road') || node.includes('what-not-to-do'))) {
              setExpandedChapterId(node);
            }
          }
        }
      } catch (err) {
        console.error("Error loading CKB data in narrative page:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getArticleTitle = (id) => {
    if (!ckbData || !ckbData.writing) return id;
    let found = null;
    Object.values(ckbData.writing).forEach(list => {
      const art = list.find(w => w.id === id || w.id === `write-${id}`);
      if (art) found = art.title;
    });
    return found || id;
  };

  const getProjectTitle = (id) => {
    if (!ckbData || !ckbData.projects) return id;
    const p = ckbData.projects.find(proj => proj.id === id);
    return p ? p.title : id;
  };

  // Mappings of MeWe chapters to the enduring questions they explore
  const questionExploringMap = {
    "write-meta-reminders": "How do organizations make better decisions? & How should uncertainty be managed?",
    "write-road2mewe": "How do communities coordinate? & What creates trust?",
    "write-road2mewe-v2": "How do data and stories work together? & How should expertise be represented?",
    "write-road2mewe-v3": "How do systems become resilient? & How do communities coordinate?",
    "write-one-road-maybe-two": "How do communities coordinate? & What creates trust?",
    "write-what-not-to-do": "What causes alignment failures? & How do institutions fail?",
    "write-interlude-kindness-alibi": "What creates trust? & How do systems become resilient?",
    "write-interlude-phoenix-rebirth": "How do systems become resilient? & How do organizations learn?",
    "write-interlude-trust-me": "What creates trust? & How do data and stories work together?",
    "write-interlude-trust-mewe": "How do communities coordinate? & What creates trust?",
    "write-interlude-interconnected-jugalbandhi": "How should humans and AI collaborate? & How do systems become resilient?"
  };

  // Mappings of MeWe chapters to related projects/articles
  const relatedEvidenceMap = {
    "write-meta-reminders": { projects: ["proj-axelrod"], articles: ["write-how-not-to-be-decision-mechanic"] },
    "write-road2mewe": { projects: ["proj-decision-labs"], articles: ["write-dichotomy"] },
    "write-road2mewe-v2": { projects: ["proj-smart-waste"], articles: ["write-principles-of-good-data-analysis"] },
    "write-road2mewe-v3": { projects: ["proj-smart-waste"], articles: ["write-antifragile-notes-and-review"] },
    "write-one-road-maybe-two": { projects: ["proj-decision-labs"], articles: ["write-effects-of-vipassana"] },
    "write-what-not-to-do": { projects: ["proj-smart-waste"], articles: ["write-efficiency-vs-effectiveness", "write-stack-ranking-16"] },
    "write-interlude-kindness-alibi": { projects: ["proj-decision-labs"], articles: ["write-leakcraft"] },
    "write-interlude-phoenix-rebirth": { projects: ["proj-smart-waste"], articles: ["write-low-level-systems-debugging"] },
    "write-interlude-trust-me": { projects: ["proj-axelrod"], articles: ["write-dichotomy"] },
    "write-interlude-trust-mewe": { projects: ["proj-decision-labs"], articles: ["write-leakcraft"] },
    "write-interlude-interconnected-jugalbandhi": { projects: ["proj-smart-waste"], articles: ["write-technical-debt-in-ml-models"] }
  };

  const getMeweArticles = () => {
    if (!ckbData || !ckbData.writing) return [];
    const list = [];
    Object.values(ckbData.writing).forEach(subList => {
      subList.forEach(item => {
        if (
          item.id.includes('mewe') ||
          item.id.includes('interlude') ||
          item.id.includes('reminders') ||
          item.id.includes('one-road') ||
          item.id.includes('what-not-to-do')
        ) {
          list.push(item);
        }
      });
    });
    return list;
  };

  const meweList = getMeweArticles();

  const toggleChapter = (id) => {
    if (expandedChapterId === id) {
      setExpandedChapterId(null);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.delete('node');
        window.history.pushState({}, '', url);
      }
    } else {
      setExpandedChapterId(id);
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('node', id);
        window.history.pushState({}, '', url);
      }
    }
  };

  return (
    <div className="container max-w-4xl mx-auto space-y-12 py-0">
      {/* Intro Header */}
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight leading-tight">
          {t('v2.narrative.title')}
        </h1>
        <p className="text-slate-300 text-base max-w-2xl leading-relaxed">
          {t('v2.narrative.subtitle')}
        </p>
      </header>

      {/* Speculative Research Philosophy Card */}
      <section className="card bg-slate-900/40 border-indigo-900/40 p-6 md:p-8 space-y-4">
        <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2 font-mono">
          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t('ui.narrative.philosophy_heading')}</span>
        </h2>
        <ShieldText className="text-sm md:text-base text-slate-200 leading-relaxed max-w-prose">
          {t('v2.narrative.research_philosophy')}
        </ShieldText>
      </section>

      {/* AI Disclosure Card */}
      <section className="card bg-slate-900/25 border-slate-800/80 p-6 flex items-start gap-4">
        <div className="w-10 h-10 bg-indigo-950/50 text-indigo-400 rounded-lg flex items-center justify-center border border-indigo-900/60 shrink-0">
          <Info className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
            {t('v2.narrative.disclosure_title')}
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed max-w-prose">
            {t('v2.narrative.disclosure_desc')}
          </p>
        </div>
      </section>

      {/* Chapters Accordion */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-slate-100 tracking-tight">
          {t('ui.narrative.chapters_heading')}
        </h2>

        {loading ? (
          <SkeletonAccordionList count={5} />
        ) : meweList.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title={t('ui.empty.narrative_title')}
            description={t('ui.empty.narrative_desc')}
            actionLabel={t('ui.empty.narrative_action')}
            onAction={() => setExpandedChapterId(null)}
          />
        ) : (
          <div className="space-y-4">
            {meweList.map((chapter) => {
              const isExpanded = expandedChapterId === chapter.id;
              const question = questionExploringMap[chapter.id] || "Socio-political systems and coordination models.";
              const evidence = relatedEvidenceMap[chapter.id];

              return (
                <article
                  key={chapter.id}
                  className={`card p-0 overflow-hidden transition-colors duration-200 ${
                    isExpanded
                      ? 'border-indigo-500/40 bg-slate-900/55'
                      : 'hover:border-slate-700 bg-slate-900/25'
                  }`}
                >
                  {/* Collapsed Header */}
                  <button
                    type="button"
                    onClick={() => toggleChapter(chapter.id)}
                    aria-expanded={isExpanded}
                    className="w-full p-6 flex justify-between items-center text-left cursor-pointer gap-4"
                  >
                    <div className="space-y-2">
                      <span className="inline-block bg-indigo-950/50 text-indigo-300 border border-indigo-900/60 text-xs font-semibold px-2.5 py-0.5 rounded-md uppercase font-mono tracking-wider">
                        {t('ui.narrative.badge_ai')}
                      </span>
                      <h3 className="text-lg font-bold text-slate-100 leading-snug">
                        {chapter.title}
                      </h3>
                      <ShieldText className="text-sm text-slate-400 italic leading-relaxed">
                        {chapter.summary}
                      </ShieldText>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-indigo-400' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Expanded Body */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-6 border-t border-slate-800/80 space-y-6 animate-fadeIn">
                      {/* What Question is it Exploring? */}
                      <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                        <span className="text-xs bg-indigo-950/60 text-indigo-300 border border-indigo-900/60 font-semibold px-2.5 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                          {t('ui.narrative.inquiry_badge')}
                        </span>
                        <div className="text-sm text-slate-300 leading-relaxed">
                          <strong className="text-slate-200 font-mono">{t('ui.narrative.question_prefix')}</strong>{" "}
                          <span className="italic font-medium text-indigo-300">{question}</span>
                        </div>
                      </div>

                      {/* Full Story Content - Protected via Private ShieldFont */}
                      <ShieldText as="div" className="text-slate-200 leading-relaxed font-sans whitespace-pre-wrap max-w-prose text-base">
                        {chapter.content}
                      </ShieldText>

                      {/* Related Evidence Footer */}
                      {evidence && (
                        <div className="pt-6 border-t border-slate-800/80 space-y-4">
                          <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                            {t('ui.narrative.evidence_heading')}
                          </span>
                          <div className="flex flex-wrap gap-2 text-xs">
                            {evidence.projects.map(pId => (
                              <a
                                key={pId}
                                href={`/portfolio?id=${pId}`}
                                className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-indigo-950/40 text-indigo-400 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/50 px-3 py-2 rounded-lg font-medium transition-colors"
                              >
                                <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{t('ui.narrative.project_prefix')} {getProjectTitle(pId)}</span>
                                <ExternalLink className="w-3 h-3 opacity-70 shrink-0" aria-hidden="true" />
                              </a>
                            ))}
                            {evidence.articles.map(aId => (
                              <a
                                key={aId}
                                href={`/career?node=${aId}`}
                                className="inline-flex items-center gap-2 bg-slate-950/70 hover:bg-slate-800/80 text-slate-200 hover:text-white border border-slate-800 hover:border-indigo-500/40 px-3 py-2 rounded-lg font-medium transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                                <span>{t('ui.narrative.article_prefix')} {getArticleTitle(aId)}</span>
                                <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
