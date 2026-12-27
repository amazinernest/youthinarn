import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'YARN | Youth in Agroecology and Restoration Network', template: '%s | YARN' },
  description: SITE.description,
  applicationName: 'YARN',
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.png', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_NG' },
  twitter: { card: 'summary_large_image', site: '@YouthinAgroNet' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: [{ color: '#f1eee7' }], width: 'device-width', initialScale: 1 };

const motionBoot = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-ok');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('motion-ok')},3500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
