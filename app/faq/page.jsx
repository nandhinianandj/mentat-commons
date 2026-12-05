import React from 'react';
import { locales, t } from '../../lib/i18n';
import { HelpCircle, ChevronRight, MessageSquare, Terminal, ArrowRight } from 'lucide-react';
import ShieldText from '../../components/ShieldText';

export default function FAQPage() {
  const faqList = locales.faq || [];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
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
        "name": "FAQ",
        "item": "https://www.mentatcommons.com/faq"
      }
    ]
  };

  const diagnosticMailto = "mailto:nandhini@mentatcommons.com?subject=Mentat%20Commons%20Architecture%20Diagnostic%20Request&body=1.%20What%20is%20your%20current%20core%20LLM%2FML%20production%20stack%3F%0D%0A2.%20What%20is%20the%20primary%20operational%20symptom%20you%20are%20facing%20(e.g.%2C%20silent%20model%20decay%2C%20dataset%20leakage%2C%20vanity%20dashboard%20waste)%3F%0D%0A3.%20What%20is%20the%20current%20scale%20of%20your%20engineering%20team%20%2F%20active%20sprints%3F";

  return (
    <div className="container max-w-3xl mx-auto space-y-12 py-0">
      {/* Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Semantic Page Header */}
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('ui.faq_page.title')}</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl leading-relaxed">
          {t('ui.faq_page.intro')}
        </p>
        <div className="text-slate-400 text-xs font-mono tabular-nums">
          <span>{t('ui.faq_page.updated')}</span>
        </div>
      </header>

      {/* Semantic FAQ Portal Section */}
      <section aria-labelledby="faq-portal-heading" className="space-y-6">
        <h2 id="faq-portal-heading" className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-4">
          <Terminal className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('ui.faq_page.section_title')}</span>
        </h2>

        <div className="space-y-4">
          {faqList.map((item, idx) => (
            <article
              key={idx}
              className="faq-item"
              itemScope
              itemType="https://schema.org/Question"
            >
              <details className="group border border-slate-800/80 bg-slate-900/25 rounded-2xl p-6 hover:border-slate-700 transition-colors [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4 rounded-lg">
                  <h3
                    itemProp="name"
                    className="font-semibold text-slate-100 text-base flex items-start gap-3 leading-snug"
                  >
                    <span className="text-indigo-400 text-xs font-mono font-bold tabular-nums h-6 flex items-center shrink-0">
                      Q{idx + 1}.
                    </span>
                    <span>{item.q}</span>
                  </h3>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 group-open:text-indigo-400 transition-transform duration-150 shrink-0" aria-hidden="true" />
                </summary>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                  className="mt-4 pt-4 border-t border-slate-800/80 text-slate-300 text-sm md:text-base leading-relaxed"
                >
                  <ShieldText itemProp="text">{item.a}</ShieldText>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* Inquiry Block */}
      <section aria-labelledby="inquiry-heading" className="bg-slate-900/40 border border-indigo-900/40 rounded-2xl p-6 md:p-8 space-y-4">
        <h2 id="inquiry-heading" className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
          <span>{t('ui.faq_page.inquiry_title')}</span>
        </h2>
        <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
          {t('ui.faq_page.inquiry_desc')}
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <a href={diagnosticMailto} className="cta text-sm group">
            <span>{t('ui.faq_page.cta_diagnostics')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
          <a href="/contact" className="btn-secondary text-sm">
            {t('ui.faq_page.cta_form')}
          </a>
        </div>
      </section>
    </div>
  );
}
