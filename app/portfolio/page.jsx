"use client";

import React, { useState, useEffect } from 'react';
import {
  Compass,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Shield,
  Lightbulb,
  CheckCircle2,
  Maximize2,
  X,
  Briefcase
} from 'lucide-react';
import { t } from '../../lib/i18n';
import EmptyState from '../../components/EmptyState';
import { SkeletonCardGrid, SkeletonDetailView } from '../../components/Skeleton';

export default function PortfolioPage() {
  const [ckbData, setCkbData] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isInitialDetailParam, setIsInitialDetailParam] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const pId = params.get('id') || params.get('project');
      if (pId) setIsInitialDetailParam(true);
    }

    async function loadData() {
      try {
        const res = await fetch('/api/ckb/data');
        if (res.ok) {
          const data = await res.json();
          setCkbData(data);

          if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const pId = params.get('id') || params.get('project');
            if (pId && data.projects.some(p => p.id === pId)) {
              setSelectedProjectId(pId);
            }
          }
        }
      } catch (err) {
        console.error("Error loading CKB data in portfolio:", err);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const projects = ckbData?.projects || [];
  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const handleSelectProject = (id) => {
    setSelectedProjectId(id);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('id', id);
      window.history.pushState({}, '', url);
    }
  };

  const handleClearSelection = () => {
    setSelectedProjectId(null);
    setIsInitialDetailParam(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('id');
      window.history.pushState({}, '', url);
    }
  };

  // Static articles mapping for related links
  const relatedArticlesMap = {
    "proj-axelrod": ["write-how-not-to-be-decision-mechanic", "write-dichotomy", "write-my-stock-market-dabblings"],
    "proj-smart-waste": ["write-alignment-ai-agents-future-of-swe", "write-exploring-the-chestxray14-dataset-problems", "write-shotdetect-logic"],
    "proj-solar-optimization": ["write-low-level-systems-debugging", "write-systems-optimization-playbook"],
    "proj-decision-labs": ["write-efficiency-vs-effectiveness", "write-effects-of-vipassana", "write-leakcraft"],
    "proj-social-animals": ["write-interlude-interconnected-jugalbandhi", "write-interlude-trust-mewe", "write-one-road-maybe-two"],
    "proj-morphogenesis": ["write-systems-optimization-playbook", "write-low-level-systems-debugging", "write-antifragile-notes-and-review"]
  };

  const getArticleTitle = (id) => {
    if (!ckbData || !ckbData.writing) return id;
    let found = null;
    Object.values(ckbData.writing).forEach(list => {
      const art = list.find(w => w.id === id || w.id === `write-${id}`);
      if (art) found = art.title;
    });
    return found || id;
  };

  if (!ckbData) {
    return (
      <div className="container max-w-4xl mx-auto space-y-8 py-0">
        <div className="space-y-2">
          <div className="h-8 w-64 bg-slate-800/60 rounded animate-pulse" />
          <div className="h-5 w-96 max-w-full bg-slate-800/50 rounded animate-pulse" />
        </div>
        {isInitialDetailParam ? <SkeletonDetailView /> : <SkeletonCardGrid count={6} />}
      </div>
    );
  }

  return (
    <div className="container max-w-4xl mx-auto space-y-8 py-0">
      {/* Header */}
      {!selectedProject ? (
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
            {t('v2.portfolio.title')}
          </h1>
          <p className="text-base text-slate-400">
            {t('v2.portfolio.subtitle')}
          </p>
        </header>
      ) : (
        <button
          type="button"
          onClick={handleClearSelection}
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
          <span>{t('ui.portfolio.back_to_list')}</span>
        </button>
      )}

      {/* Grid List View or Empty State */}
      {!selectedProject ? (
        projects.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title={t('ui.empty.portfolio_title')}
            description={t('ui.empty.portfolio_desc')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="card bg-slate-900/25 border-slate-800/80 hover:border-slate-700 transition-colors duration-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider block">
                    {proj.organization}
                  </span>
                  <h2 className="text-lg font-bold text-slate-100 leading-snug">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {proj.problem}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectProject(proj.id)}
                    className="btn-secondary flex-1 text-sm group"
                  >
                    <span>{t('ui.portfolio.explore_cta')}</span>
                    <ArrowRight className="w-4 h-4 text-indigo-400 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                  {proj.links && proj.links.length > 0 && (
                    <a
                      href={proj.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={proj.links[0].name}
                      aria-label={proj.links[0].name}
                      className="btn-secondary px-3 text-xs text-indigo-400 hover:text-indigo-300 shrink-0"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t('ui.portfolio.live_app')}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Case Study Deep-dive Detail View */
        <article className="card bg-slate-900/25 border-slate-800 p-6 md:p-8 space-y-8 animate-fadeIn">
          {/* Title header */}
          <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:justify-between md:items-end gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-widest block">
                {t('ui.portfolio.eyebrow_prefix')} // {selectedProject.organization}
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 leading-tight">
                {selectedProject.title}
              </h1>
            </div>
            {selectedProject.links && selectedProject.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedProject.links.map(lnk => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta text-xs md:text-sm"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{lnk.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Problem & Context Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/50 border border-slate-800/80 p-6 rounded-xl space-y-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('ui.portfolio.problem_label')}</span>
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.problem}
              </p>
            </div>
            <div className="bg-slate-950/50 border border-slate-800/80 p-6 rounded-xl space-y-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('ui.portfolio.context_label')}</span>
              </span>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.context}
              </p>
            </div>
          </div>

          {/* Approach & Solution Section */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
              {t('ui.portfolio.approach_heading')}
            </h2>
            <div className="bg-slate-950/40 border border-slate-800 p-6 rounded-xl space-y-4">
              <div className="space-y-2">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                  {t('ui.portfolio.solution_label')}
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.solution}</p>
              </div>
              {selectedProject.architecture && (
                <div className="space-y-2 pt-4 border-t border-slate-800/80">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                    {t('ui.portfolio.implementation_label')}
                  </span>
                  <p className="text-sm text-slate-300 leading-relaxed font-mono">{selectedProject.architecture}</p>
                </div>
              )}
            </div>
          </div>

          {/* Decisions & Trade-offs Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {t('ui.portfolio.decisions_label')}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.decisions}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {t('ui.portfolio.tradeoffs_label')}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{selectedProject.tradeoffs}</p>
            </div>
          </div>

          {/* Outcomes & Impact Section */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
              {t('ui.portfolio.outcomes_heading')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedProject.outcomes && selectedProject.outcomes.map((out, idx) => (
                <div key={idx} className="flex gap-3 items-start bg-slate-950/60 border border-slate-800 p-4 rounded-xl text-sm text-slate-200">
                  <span className="h-5 flex items-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{out}</span>
                </div>
              ))}
              {selectedProject.impact && selectedProject.impact.map((imp, idx) => (
                <div key={idx} className="flex gap-3 items-start bg-indigo-950/25 border border-indigo-900/50 p-4 rounded-xl text-sm text-slate-200">
                  <span className="h-5 flex items-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{imp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reusable Lessons / Stories */}
          {selectedProject.reusable_stories && selectedProject.reusable_stories.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest">
                {t('ui.portfolio.lessons_heading')}
              </h2>
              <ul className="space-y-3">
                {selectedProject.reusable_stories.map((story, idx) => (
                  <li key={idx} className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 flex gap-3 items-start text-sm text-slate-300 leading-relaxed">
                    <span className="h-5 flex items-center shrink-0">
                      <Lightbulb className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                    </span>
                    <span>{story}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Visual Gallery for Projects (accessible button thumbnails + lightbox) */}
          {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
            <div className="pt-6 border-t border-slate-800 space-y-4">
              <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-2 font-mono">
                <Maximize2 className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{t('ckb.explorer.screenshot_gallery')}</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectedProject.screenshots.map((shot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxImage(shot)}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-3 hover:border-indigo-500/60 cursor-pointer transition-colors group overflow-hidden text-left"
                    title={t('ckb.explorer.click_zoom')}
                  >
                    <div className="h-32 bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                      {shot.url.includes('placeholder') ? (
                        <div className="w-full h-full flex flex-col justify-between p-3 font-mono text-xs text-slate-400 bg-gradient-to-br from-indigo-950/30 via-slate-900 to-slate-950">
                          <div className="flex justify-between">
                            <span>[SCREEN_{idx + 1}]</span>
                            <span className="text-indigo-400 font-semibold">{t('ui.portfolio.ready_badge')}</span>
                          </div>
                          <div className="text-center text-indigo-400/80 font-semibold uppercase tracking-wider">
                            {t('ui.portfolio.simulation_view')}
                          </div>
                          <div className="text-right text-slate-400">{t('ui.portfolio.fps_badge')}</div>
                        </div>
                      ) : (
                        <img
                          src={shot.url}
                          alt={shot.caption}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-snug mt-2 line-clamp-2">
                      {shot.caption}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Footer */}
          <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider mr-2">
              {t('ui.portfolio.technologies_label')}
            </span>
            {selectedProject.technologies.map(tech => (
              <span key={tech} className="bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs px-3 py-1 rounded-lg">
                {tech}
              </span>
            ))}
          </div>

          {/* Interconnected Articles Footer */}
          {relatedArticlesMap[selectedProject.id] && (
            <div className="pt-6 border-t border-slate-800 space-y-4">
              <span className="text-xs text-indigo-400 font-semibold uppercase tracking-widest block">
                {t('ui.portfolio.related_heading')}
              </span>
              <div className="flex flex-col gap-2">
                {relatedArticlesMap[selectedProject.id].map(artId => (
                  <a
                    key={artId}
                    href={`/career?node=${artId}`}
                    className="flex justify-between items-center bg-slate-950 hover:bg-indigo-950/30 border border-slate-800 hover:border-indigo-500/50 p-4 rounded-xl text-sm text-slate-200 hover:text-white transition-colors group"
                  >
                    <span>{getArticleTitle(artId)}</span>
                    <ArrowRight className="w-4 h-4 text-indigo-400 transition-transform duration-150 group-hover:translate-x-1 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4 animate-fadeIn"
        >
          <div className="absolute top-4 right-4 z-50">
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label={t('ui.portfolio.close_lightbox')}
              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-full text-white transition-transform active:scale-95"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-4"
          >
            {lightboxImage.url.includes('placeholder') ? (
              <div className="w-full h-80 sm:h-[448px] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between p-6 font-mono shadow-2xl">
                <div className="flex justify-between items-center text-slate-400 text-xs border-b border-slate-800 pb-4">
                  <span>[MENTAT_COMMONS // SIMULATION_PREVIEW]</span>
                  <span className="text-indigo-400 font-semibold">{t('ui.portfolio.ready_badge')}</span>
                </div>
                <div className="text-center space-y-2 my-auto">
                  <div className="text-indigo-400 uppercase tracking-widest text-sm font-bold">
                    {lightboxImage.caption.split(':')[0]}
                  </div>
                  <p className="text-slate-400 max-w-md mx-auto text-xs leading-relaxed">
                    {lightboxImage.caption}
                  </p>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-xs border-t border-slate-800 pt-4">
                  <span>{t('ui.portfolio.simulation_view')}</span>
                  <span>{t('ui.portfolio.fps_badge')}</span>
                </div>
              </div>
            ) : (
              <div className="w-full max-h-[70vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center shadow-2xl p-2">
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.caption}
                  className="max-w-full max-h-[68vh] object-contain rounded-xl"
                />
              </div>
            )}

            <div className="text-slate-200 text-center max-w-2xl px-6 py-4 bg-slate-900/90 border border-slate-800 rounded-xl">
              <p className="text-sm leading-relaxed">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
