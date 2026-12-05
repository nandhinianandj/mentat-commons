"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Layers, ArrowRight, ShieldCheck, FileSearch } from 'lucide-react';
import orgData from '../../data/organizational_systems.json';
import { t } from '../../lib/i18n';
import ShieldText from '../../components/ShieldText';
import EmptyState from '../../components/EmptyState';

export default function OrganizationalSystemsIndexPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const publishedItems = (orgData.items || []).filter(
    item => item.publication_status === 'published'
  );

  const filteredItems = publishedItems.filter(item => {
    if (activeFilter === 'all') return true;
    return item.content_type === activeFilter;
  });

  // Single-accent monochrome discipline: differentiate types via border/surface emphasis, not rainbow colors
  const getBadgeStyle = (type) => {
    switch (type) {
      case 'essay':
        return 'bg-indigo-950/50 text-indigo-300 border-indigo-800/70';
      case 'field_case':
        return 'bg-slate-800/80 text-slate-200 border-slate-700';
      default:
        return 'bg-slate-900 text-slate-300 border-slate-800';
    }
  };

  const getTypeName = (type) => {
    switch (type) {
      case 'field_case':
        return t('org_systems.type_field_case');
      case 'essay':
        return t('org_systems.type_essay');
      case 'field_note':
        return t('org_systems.type_field_note');
      default:
        return type;
    }
  };

  const filters = [
    { id: 'all', label: t('org_systems.filter_all'), count: publishedItems.length },
    { id: 'field_case', label: t('org_systems.filter_cases'), count: publishedItems.filter(i => i.content_type === 'field_case').length },
    { id: 'essay', label: t('org_systems.filter_essays'), count: publishedItems.filter(i => i.content_type === 'essay').length },
  ];

  return (
    <div className="container max-w-4xl mx-auto space-y-12 py-0 animate-fadeIn">
      {/* Semantic Page Header */}
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-950/40 text-indigo-400 border border-indigo-900/60 rounded-full text-xs font-mono">
          <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('ui.org_portal.badge')}</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          {t('org_systems.portal_title')}
        </h1>
        <ShieldText className="text-slate-300 text-base max-w-2xl leading-relaxed">
          {orgData.introduction.description}
        </ShieldText>
      </header>

      {/* Working Thesis Callout Card */}
      <section className="card bg-slate-900/40 border-slate-800 p-6 md:p-8 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 font-mono">
          {t('org_systems.working_thesis_title')}
        </h2>
        <ShieldText as="blockquote" className="text-slate-100 text-base italic border-l-2 border-indigo-500 pl-4 py-1 leading-relaxed">
          &ldquo;{orgData.introduction.thesis}&rdquo;
        </ShieldText>
        <p className="text-xs text-slate-400 font-mono">
          {t('ui.org_portal.thesis_sub')}
        </p>
      </section>

      {/* Filter Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4" role="tablist" aria-label="Filter articles">
        {filters.map((f) => {
          const active = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {f.label} ({f.count})
            </button>
          );
        })}
      </div>

      {/* Articles Feed */}
      <section className="space-y-6" aria-label="Organizational Systems Articles">
        {filteredItems.length === 0 ? (
          <EmptyState
            icon={FileSearch}
            title={t('ui.empty.org_title')}
            description={t('ui.empty.org_desc')}
            actionLabel={t('ui.empty.org_action')}
            onAction={() => setActiveFilter('all')}
          />
        ) : (
          filteredItems.map(item => (
            <article
              key={item.id}
              className="card bg-slate-900/25 hover:border-slate-700 transition-colors duration-200 p-6 md:p-8 space-y-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className={`uppercase font-semibold tracking-wider px-2.5 py-0.5 rounded border ${getBadgeStyle(item.content_type)}`}>
                    {getTypeName(item.content_type)}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">•</span>
                  <span className="text-slate-400 tabular-nums">{item.reading_time}</span>
                  {item.published_at && (
                    <>
                      <span className="text-slate-400" aria-hidden="true">•</span>
                      <span className="text-slate-400 tabular-nums">{item.published_at}</span>
                    </>
                  )}
                </div>

                <Link href={`/organizational-systems/${item.slug}`} className="block group">
                  <h2 className="text-xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors tracking-tight">
                    {item.title}
                  </h2>
                </Link>

                <ShieldText className="text-slate-300 text-sm leading-relaxed">
                  {item.summary}
                </ShieldText>

                {item.themes && item.themes.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.themes.map((th, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-950/70 text-slate-300 border border-slate-800 px-2.5 py-1 rounded-md text-xs font-mono"
                      >
                        {th}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                  <span>{t('ui.org_portal.linked_offering')} </span>
                  <Link
                    href={`/services/${item.related_service?.slug}`}
                    className="text-indigo-400 hover:underline font-semibold"
                  >
                    {item.related_service?.title}
                  </Link>
                </div>
                <Link
                  href={`/organizational-systems/${item.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
                >
                  <span>{t('org_systems.read_article')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Editorial Backlog Note */}
      <section className="bg-slate-900/25 border border-slate-800/80 rounded-2xl p-6 text-center space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 font-mono">
          {t('ui.org_portal.backlog_title')}
        </h3>
        <p className="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          {t('ui.org_portal.backlog_desc')}
        </p>
      </section>
    </div>
  );
}
