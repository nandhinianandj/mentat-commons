import React from 'react';
import { locales, t } from '../../../lib/i18n';
import { ArrowLeft, CheckCircle2, Clock, HelpCircle, Briefcase, ArrowRight, AlertCircle } from 'lucide-react';
import ShieldText from '../../../components/ShieldText';
import EmptyState from '../../../components/EmptyState';

export async function generateStaticParams() {
  const services = locales.services || {};
  return Object.keys(services).map((slug) => ({
    slug: slug,
  }));
}

export default function ServiceDetailPage({ params }) {
  const { slug } = params;
  const service = locales.services[slug];

  if (!service) {
    return (
      <div className="container max-w-3xl mx-auto py-8">
        <EmptyState
          icon={AlertCircle}
          title={t('ui.empty.service_not_found_title')}
          description={t('ui.empty.service_not_found_desc')}
          actionLabel={t('ui.empty.service_not_found_action')}
          actionHref="/services"
        />
      </div>
    );
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description,
    "provider": {
      "@type": "ProfessionalService",
      "name": "Mentat Commons",
      "url": "https://www.mentatcommons.com",
      "logo": "https://www.mentatcommons.com/images/mentat-commons-og.png",
      "email": "nandhini.anandj@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Remote",
        "addressCountry": "Worldwide"
      }
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": service.pricing.starting_from.replace(/[^0-9]/g, ''),
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "priceCurrency": "INR",
        "price": service.pricing.starting_from.replace(/[^0-9]/g, ''),
        "unitText": "Engagement Sprint"
      }
    }
  };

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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": service.title,
        "item": `https://www.mentatcommons.com/services/${slug}`
      }
    ]
  };

  return (
    <div className="container max-w-3xl mx-auto space-y-12 py-0">
      {/* Dynamic Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Navigation and Metadata */}
      <div>
        <a
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" />
          <span>{t('ui.services_page.back_all')}</span>
        </a>
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
            {service.title}
          </h1>
          <p className="text-sm text-indigo-400 font-semibold tracking-wider uppercase">
            {service.tagline}
          </p>
          <div className="text-slate-400 text-xs flex flex-wrap gap-3 font-mono tabular-nums">
            <span>{t('ui.services_page.published')}</span>
            <span aria-hidden="true">•</span>
            <span>{t('ui.services_page.updated')}</span>
          </div>
        </div>
      </div>

      {/* Service Core Description */}
      <section className="card bg-slate-900/35 border-slate-800/80 p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-100">{t('ui.services_page.what_is')}</h2>
        <ShieldText className="text-slate-300 text-base leading-relaxed">
          {service.description}
        </ShieldText>
      </section>

      {/* Who is this for & Pricing Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-slate-900/25 border-slate-800/80 p-6 space-y-4">
          <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('ui.services_page.who_for')}</span>
          </h3>
          <ShieldText className="text-slate-300 text-sm leading-relaxed">
            {service.for}
          </ShieldText>
        </div>

        <div className="card bg-slate-900/25 border-indigo-900/40 p-6 space-y-4">
          <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('ui.services_page.pricing_title')}</span>
          </h3>
          <ul className="text-sm space-y-2 text-slate-300 tabular-nums">
            <li><strong className="text-slate-100">{t('ui.services_page.starting_from')}</strong> {service.pricing.starting_from}</li>
            <li><strong className="text-slate-100">{t('ui.services_page.typical_range')}</strong> {service.pricing.typical_range}</li>
            <li><strong className="text-slate-100">{t('ui.services_page.pricing_model')}</strong> {service.pricing.model}</li>
            <li><strong className="text-slate-100">{t('ui.services_page.timeline')}</strong> {service.timeline}</li>
          </ul>
        </div>
      </div>

      {/* Typical Problems Resolved */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100">{t('ui.services_page.problems_title')}</h2>
        <div className="space-y-3">
          {service.problems.map((prob, idx) => (
            <div key={idx} className="flex gap-3 items-start bg-slate-900/30 p-4 border border-slate-800/80 rounded-xl">
              <span className="w-6 h-6 bg-slate-900 border border-slate-700 text-slate-300 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold">
                {idx + 1}
              </span>
              <ShieldText className="text-slate-300 text-sm leading-relaxed">{prob}</ShieldText>
            </div>
          ))}
        </div>
      </section>

      {/* Core Deliverables & Technologies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-100">{t('ui.services_page.deliverables_title')}</h2>
          <div className="space-y-3">
            {service.deliverables.map((del, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <span className="h-5 flex items-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                </span>
                <ShieldText as="span" className="text-slate-300 text-sm leading-relaxed">{del}</ShieldText>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-100">{t('ui.services_page.stack_title')}</h2>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Expected Outcomes */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-100">{t('ui.services_page.outcomes_title')}</h2>
        <div className="space-y-3">
          {service.outcomes.map((out, idx) => (
            <div key={idx} className="flex gap-3 items-start bg-slate-900/30 p-4 border border-slate-800/80 rounded-xl">
              <span className="w-6 h-6 bg-indigo-950/60 border border-indigo-800/60 text-indigo-400 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <ShieldText className="text-slate-200 text-sm leading-relaxed">{out}</ShieldText>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps Engagement */}
      <section className="bg-slate-900/50 border border-indigo-900/50 rounded-2xl p-6 md:p-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('ui.services_page.next_steps_title')}</span>
        </h2>
        <ShieldText className="text-slate-300 text-sm leading-relaxed">
          {service.next_steps}
        </ShieldText>
        <div className="pt-2">
          <a href="/contact" className="cta text-sm group">
            <span>{t('ui.services_page.initiate_contact')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </div>
  );
}
