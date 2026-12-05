import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, AlertTriangle, HelpCircle, ArrowRight, Layers, FileX } from 'lucide-react';
import orgData from '../../../data/organizational_systems.json';
import { t } from '../../../lib/i18n';
import ShieldText from '../../../components/ShieldText';
import EmptyState from '../../../components/EmptyState';

export async function generateStaticParams() {
  const publishedItems = (orgData.items || []).filter(
    item => item.publication_status === 'published'
  );
  return publishedItems.map(item => ({
    slug: item.slug
  }));
}

export default function OrganizationalSystemArticlePage({ params }) {
  const { slug } = params;
  const item = (orgData.items || []).find(i => i.slug === slug);

  if (!item) {
    return (
      <div className="container max-w-3xl mx-auto py-8">
        <EmptyState
          icon={FileX}
          title={t('ui.empty.org_not_found_title')}
          description={t('ui.empty.org_not_found_desc')}
          actionLabel={t('org_systems.back_to_index')}
          actionHref="/organizational-systems"
        />
      </div>
    );
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.mentatcommons.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Organizational Systems",
        "item": "https://www.mentatcommons.com/organizational-systems"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": item.title,
        "item": `https://www.mentatcommons.com/organizational-systems/${slug}`
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": item.title,
    "description": item.summary,
    "datePublished": item.published_at,
    "author": {
      "@type": "Person",
      "name": "Nandhini Anand Jeyahar",
      "url": "https://www.mentatcommons.com/about"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Mentat Commons",
      "url": "https://www.mentatcommons.com",
      "logo": "https://www.mentatcommons.com/images/mentat-commons-og.png"
    }
  };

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

  return (
    <div className="container max-w-3xl mx-auto space-y-12 py-0">
      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Top Navigation */}
      <div>
        <Link
          href="/organizational-systems"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
          <span>{t('org_systems.back_to_index')}</span>
        </Link>

        {/* 1. Header & Concise Opening Hook */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className={`uppercase font-semibold tracking-wider px-2.5 py-0.5 rounded border ${getBadgeStyle(item.content_type)}`}>
              {getTypeName(item.content_type)}
            </span>
            <span className="text-slate-400" aria-hidden="true">•</span>
            <div className="flex items-center gap-2 text-slate-400 tabular-nums">
              <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span>{item.reading_time}</span>
            </div>
            {item.published_at && (
              <>
                <span className="text-slate-400" aria-hidden="true">•</span>
                <div className="flex items-center gap-2 text-slate-400 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{item.published_at}</span>
                </div>
              </>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight leading-tight">
            {item.title}
          </h1>

          {item.hook && (
            <ShieldText className="text-base text-slate-200 font-medium leading-relaxed border-l-2 border-indigo-500 pl-4 py-1">
              {item.hook}
            </ShieldText>
          )}

          <ShieldText className="text-slate-300 text-sm leading-relaxed">
            {item.summary}
          </ShieldText>
        </header>
      </div>

      {/* 2. Operational Context */}
      <section className="card bg-slate-900/35 border-slate-800/80 p-6 md:p-8 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 font-mono">
          {t('org_systems.section_context')}
        </h2>
        <ShieldText className="text-slate-300 text-base leading-relaxed">
          {item.context_setting}
        </ShieldText>
      </section>

      {/* 3. Observed Symptoms & Events */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
          <AlertTriangle className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('org_systems.section_observations')}</span>
        </h2>
        <div className="space-y-3">
          {item.observed_events.map((evt, idx) => (
            <div key={idx} className="flex gap-3 items-start bg-slate-900/25 p-4 border border-slate-800/80 rounded-xl">
              <span className="w-6 h-6 bg-slate-900 border border-slate-700 text-slate-300 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold tabular-nums">
                {idx + 1}
              </span>
              <ShieldText className="text-slate-300 text-sm leading-relaxed">
                {evt}
              </ShieldText>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Structural Interpretation & Systemic Hypothesis */}
      <section className="space-y-4 bg-slate-900/50 border border-indigo-900/50 rounded-2xl p-6 md:p-8">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('org_systems.section_hypothesis')}</span>
        </h2>
        <ShieldText className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">
          {item.structural_hypothesis}
        </ShieldText>
      </section>

      {/* 5. Alternative Explanations & Evidence Limits */}
      <section className="card bg-slate-900/25 border-slate-800/80 p-6 md:p-8 space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-300 font-mono">
          {t('org_systems.section_alternatives')}
        </h2>
        <ul className="space-y-3">
          {item.alternative_explanations.map((alt, idx) => (
            <li key={idx} className="flex gap-3 items-start text-sm text-slate-300 leading-relaxed">
              <span className="text-indigo-400 font-bold" aria-hidden="true">•</span>
              <ShieldText as="span">{alt}</ShieldText>
            </li>
          ))}
        </ul>
        {item.evidence_limitations && (
          <div className="pt-4 border-t border-slate-800/80">
            <span className="text-xs uppercase font-semibold text-slate-400 font-mono block mb-1">
              {t('ui.org_portal.evidence_bound')}
            </span>
            <ShieldText className="text-xs text-slate-400 italic leading-relaxed">
              {item.evidence_limitations}
            </ShieldText>
          </div>
        )}
      </section>

      {/* 6. Practical Diagnostic Questions */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
          <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('org_systems.section_questions')}</span>
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {item.diagnostic_questions.map((q, idx) => (
            <div key={idx} className="bg-slate-900/35 border border-slate-800/80 p-4 rounded-xl flex gap-3 items-start">
              <span className="text-indigo-400 font-mono font-bold text-xs mt-0.5 tabular-nums shrink-0">
                D{idx + 1}.
              </span>
              <ShieldText className="text-sm text-slate-200 font-medium leading-relaxed">
                {q}
              </ShieldText>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Connected Mentat Commons Service & Diagnostic Next Step */}
      {item.related_service && (
        <section className="card bg-slate-900/50 border border-indigo-900/50 p-6 md:p-8 space-y-4">
          <span className="text-xs uppercase font-semibold text-indigo-400 tracking-widest font-mono block">
            {t('org_systems.section_consulting')}
          </span>
          <h2 className="text-xl font-bold text-slate-100">
            {item.related_service.title}
          </h2>
          <ShieldText className="text-slate-300 text-sm leading-relaxed max-w-xl">
            {item.related_service.description}
          </ShieldText>
          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Link
              href={`/services/${item.related_service.slug}`}
              className="cta text-sm group"
            >
              <span>{t('ui.org_portal.explore_specs')}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-sm"
            >
              {t('org_systems.initiate_dialogue')}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
