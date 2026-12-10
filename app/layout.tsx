import './globals.css';
import type { Metadata } from 'next';
import { RuntimeRecovery } from '@/components/RuntimeRecovery';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { APP_DESCRIPTION, APP_NAME } from '@/config/app';

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})()`;

// Social/search crawlers need absolute URLs, and a subpath deployment
// (e.g. https://iamsainikhil.com/short-links) needs the base path included.
// Next does not prefix metadata icon/image paths with `basePath`, and
// resolves root-absolute paths against the origin root, so `/og-image.png`
// or `/favicon.svg` would point outside the app. Build every URL from
// NEXT_PUBLIC_SITE_URL + NEXT_PUBLIC_BASE_PATH instead.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

const resolveSiteOrigin = () => {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  if (!raw) return 'http://localhost:3000';
  try {
    return new URL(raw).origin;
  } catch {
    return 'http://localhost:3000';
  }
};

const siteOrigin = resolveSiteOrigin();
const siteUrl = `${siteOrigin}${basePath}`;
const canonicalUrl = basePath ? siteUrl : `${siteOrigin}/`;
const ogImageUrl = `${siteUrl}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: APP_NAME,
    description: APP_DESCRIPTION,
    url: canonicalUrl,
    siteName: APP_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `${APP_NAME} - URL shortener with click analytics`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: APP_NAME,
    description: APP_DESCRIPTION,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    apple: `${basePath}/apple-touch-icon.png`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <RuntimeRecovery />
        <Toaster />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
