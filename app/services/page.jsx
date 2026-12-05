import React from 'react';
import { locales, t } from '../../lib/i18n';
import { ArrowRight, Settings, Brain, Layers, Cpu, Server, Database, BookOpen, Users, Award, Shield } from 'lucide-react';
import ShieldText from '../../components/ShieldText';

const serviceIcons = {
  "ai-strategy": Brain,
  "machine-learning": Settings,
  "llm-development": Cpu,
  "rag-systems": Layers,
  "mlops": Server,
  "data-engineering": Database,
  "ai-training": BookOpen,
  "corporate-workshops": Users,
  "fractional-ai-leadership": Award,
  "ai-consulting": Shield
};

export default function ServicesPage() {
  const services = locales.services || {};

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
        "name": "Services",
        "item": "https://www.mentatcommons.com/services"
      }
    ]
  };

  const servicesListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Mentat Commons AI Consulting Services",
    "description": "Factual list of professional services in machine learning, LLM systems, MLOps, and strategic decision design.",
    "itemListElement": Object.entries(services).map(([slug, s], index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": s.title,
        "description": s.description,
        "provider": {
          "@type": "ProfessionalService",
          "name": "Mentat Commons",
          "url": "https://www.mentatcommons.com"
        },
        "url": `https://www.mentatcommons.com/services/${slug}`
      }
    }))
  };

  return (
    <div className="container max-w-4xl mx-auto space-y-12 py-0">
      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesListSchema) }}
      />

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          {t('ui.services_page.title')}
        </h1>
        <ShieldText className="text-slate-300 text-base max-w-2xl leading-relaxed">
          {t('ui.services_page.intro')}
        </ShieldText>
      </header>

      <section aria-labelledby="services-catalog-heading" className="space-y-6">
        <h2 id="services-catalog-heading" className="sr-only">{t('ui.services_page.catalog_sr')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(services).map(([slug, s]) => {
            const Icon = serviceIcons[slug] || Settings;
            return (
              <article
                key={slug}
                className="card hover:border-slate-700 bg-slate-900/25 p-6 flex flex-col justify-between space-y-6 transition-colors duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-950/50 text-indigo-400 border border-indigo-900/60 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-100 leading-snug">{s.title}</h3>
                  </div>
                  <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">{s.tagline}</p>
                  <ShieldText className="text-slate-300 text-sm leading-relaxed">{s.description}</ShieldText>
                </div>
                <div>
                  <a
                    href={`/services/${slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
                  >
                    <span>{t('ui.services_page.explore_specs')}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
