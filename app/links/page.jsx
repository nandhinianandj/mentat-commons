import React from 'react';
import { Home, Briefcase, GraduationCap, BookOpen, Compass, Code2, GitBranch, BarChart3, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { t } from '../../lib/i18n';

export default function LinksPage() {
  const internalLinks = [
    { href: '/', label: t('ui.links_page.home'), icon: Home },
    { href: '/portfolio', label: t('ui.links_page.portfolio'), icon: Briefcase },
    { href: '/training', label: t('ui.links_page.consulting'), icon: GraduationCap },
    { href: '/narrative', label: t('ui.links_page.narrative'), icon: BookOpen },
    { href: '/career', label: t('ui.links_page.career'), icon: Compass }
  ];

  const externalLinks = [
    { href: 'https://github.com/nandhinianandj', label: t('ui.links_page.github'), icon: Code2 },
    { href: 'https://gitlab.com/nandhinianandj', label: t('ui.links_page.gitlab'), icon: GitBranch },
    { href: 'https://www.kaggle.com/nandhinianandjeyahar', label: t('ui.links_page.kaggle'), icon: BarChart3 },
    { href: 'https://softwaremechanic.wordpress.com', label: t('ui.links_page.journal'), icon: BookOpen },
    { href: '/assets/Nandhini_Resume.pdf', label: t('ui.links_page.resume'), icon: FileText }
  ];

  return (
    <div className="container max-w-xl mx-auto py-0 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-50 tracking-tight">
          {t('ui.links_page.title')}
        </h1>
        <p className="text-sm text-slate-400">
          {t('ui.links_page.subtitle')}
        </p>
      </header>

      <div className="space-y-4">
        {internalLinks.map((lnk) => {
          const Icon = lnk.icon;
          return (
            <a key={lnk.href} className="link-card group" href={lnk.href}>
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{lnk.label}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all shrink-0" aria-hidden="true" />
            </a>
          );
        })}

        {externalLinks.map((lnk) => {
          const Icon = lnk.icon;
          return (
            <a
              key={lnk.href}
              className="link-card group"
              href={lnk.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{lnk.label}</span>
              </span>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors shrink-0" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
