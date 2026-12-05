'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Terminal } from 'lucide-react';
import { t } from '../../lib/i18n';

export default function ContactPage() {
  const [state, setState] = useState({ name: '', email: '', message: '', status: null });

  async function submit(e) {
    e.preventDefault();
    setState(prev => ({ ...prev, status: 'sending' }));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: state.name, email: state.email, message: state.message })
      });
      if (res.ok) {
        setState({ name: '', email: '', message: '', status: 'sent' });
      } else {
        setState(prev => ({ ...prev, status: 'error' }));
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setState(prev => ({ ...prev, status: 'error' }));
    }
  }

  const diagnosticMailto = "mailto:nandhini@mentatcommons.com?subject=Mentat%20Commons%20Architecture%20Diagnostic%20Request&body=1.%20What%20is%20your%20current%20core%20LLM%2FML%20production%20stack%3F%0D%0A2.%20What%20is%20the%20primary%20operational%20symptom%20you%20are%20facing%20(e.g.%2C%20silent%20model%20decay%2C%20dataset%20leakage%2C%20vanity%20dashboard%20waste)%3F%0D%0A3.%20What%20is%20the%20current%20scale%20of%20your%20engineering%20team%20%2F%20active%20sprints%3F";

  return (
    <div className="container max-w-2xl mx-auto space-y-12 py-0">
      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          {t('v2.contact.title')}
        </h1>
        <p className="text-slate-300 text-base leading-relaxed">
          {t('v2.contact.subtitle')}
        </p>
      </header>

      {/* High-Intent Value-to-Inbox Diagnostic Trigger */}
      <section className="bg-slate-900/40 border border-indigo-900/50 rounded-2xl p-6 md:p-8 space-y-4">
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
            <span>{t('ui.contact_page.diagnostic_title')}</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            {t('ui.contact_page.diagnostic_desc')}
          </p>
        </div>
        <div className="pt-2">
          <a href={diagnosticMailto} className="cta text-sm group">
            <span>{t('ui.contact_page.diagnostic_cta')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* Structured Fallback Proposal Form */}
      <section className="space-y-4">
        <h2 className="font-semibold text-slate-200 text-base border-b border-slate-800 pb-3">
          {t('v2.contact.form_title')}
        </h2>
        <form onSubmit={submit} className="card space-y-6 bg-slate-900/25 p-6 md:p-8">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {t('v2.contact.label_name')}
            </label>
            <input
              id="contact-name"
              required
              className="w-full px-4 py-3 border border-slate-800 bg-slate-950/70 rounded-lg text-slate-100 text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              value={state.name}
              onChange={e => setState({ ...state, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {t('v2.contact.label_email')}
            </label>
            <input
              id="contact-email"
              required
              type="email"
              className="w-full px-4 py-3 border border-slate-800 bg-slate-950/70 rounded-lg text-slate-100 text-sm focus:border-indigo-500 focus:outline-none transition-colors"
              value={state.email}
              onChange={e => setState({ ...state, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {t('v2.contact.label_message')}
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              className="w-full px-4 py-3 border border-slate-800 bg-slate-950/70 rounded-lg text-slate-100 text-sm focus:border-indigo-500 focus:outline-none transition-colors resize-none"
              value={state.message}
              onChange={e => setState({ ...state, message: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={state.status === 'sending'}
              className="cta text-sm"
            >
              {state.status === 'sending' ? t('ui.contact_page.status_sending') : t('v2.contact.btn_submit')}
            </button>
            {state.status === 'sent' && (
              <span role="status" className="inline-flex items-center gap-2 text-xs font-medium text-indigo-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('ui.contact_page.status_sent')}</span>
              </span>
            )}
            {state.status === 'error' && (
              <span role="alert" className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-800 px-3 py-2 rounded-lg border border-slate-700">
                <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{t('ui.contact_page.status_error')}</span>
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
