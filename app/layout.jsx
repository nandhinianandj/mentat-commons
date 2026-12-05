import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import SiteHeader from '../components/SiteHeader';
import { t } from '../lib/i18n';

export const metadata = {
  metadataBase: new URL('https://www.mentatcommons.com'),
  title: 'Mentat Commons — Designing decisions for collective intelligence',
  description: 'Mentat Commons — a studio and lab combining data systems, facilitation, and storytelling to help organizations think together.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Mentat Commons — Designing decisions for collective intelligence',
    description: 'Mentat Commons — a studio and lab combining data systems, facilitation, and storytelling to help organizations think together.',
    url: 'https://www.mentatcommons.com',
    siteName: 'Mentat Commons',
    images: [
      {
        url: '/images/mentat-commons-og.png',
        width: 1200,
        height: 630,
        alt: 'Mentat Commons — Designing decisions for collective intelligence',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mentat Commons — Designing decisions for collective intelligence',
    description: 'Mentat Commons — a studio and lab combining data systems, facilitation, and storytelling to help organizations think together.',
    images: ['/images/mentat-commons-og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#030712',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between antialiased">
        <div>
          <SiteHeader />
          <main className="py-12">{children}</main>
        </div>
        <footer className="border-t border-slate-800/80 bg-slate-950/80 py-8 text-center text-xs text-slate-400">
          <div className="container py-0">
            <p>{t('ui.brand.copyright')}</p>
          </div>
        </footer>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(typeof document==='undefined')return;document.addEventListener('copy',function(e){var sel=window.getSelection();if(!sel||sel.rangeCount===0)return;var node=sel.anchorNode;var el=node&&node.nodeType===3?node.parentElement:node;var shielded=el&&el.closest?el.closest('[data-typeface]'):null;if(shielded){var notice=shielded.getAttribute('data-typeface-clip-say');if(notice&&e.clipboardData){e.clipboardData.setData('text/plain',notice);e.preventDefault();}}});})();`
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
