import type { Metadata } from 'next';
import { Analytics } from '@/components/Analytics';
import './globals.css';

export const metadata: Metadata = {
  title: 'Joseph F. Otokpa - Full-Stack Developer | Web, Mobile & Game Development',
  description:
    'Portfolio of Joseph F. Otokpa, a full-stack software developer specializing in web development, mobile apps, game development, and cloud deployment. Expert in Go, Python, JavaScript, React, Next.js, and cloud technologies.',
  keywords: [
    'developer',
    'software engineer',
    'full-stack',
    'web development',
    'mobile development',
    'game development',
    'cloud',
    'devops',
    'portfolio',
  ],
  authors: [{ name: 'Joseph F. Otokpa' }],
  creator: 'Joseph F. Otokpa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://josephotokpa.dev',
    title: 'Joseph F. Otokpa - Full-Stack Developer',
    description: 'Building world-class web, mobile, and game solutions.',
    images: [
      {
        url: 'https://josephotokpa.dev/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joseph F. Otokpa - Full-Stack Developer',
    description: 'Building world-class web, mobile, and game solutions.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0a0a0f" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90' font-family='monospace' fill='%2300d8ff' font-weight='bold'>J</text></svg>" />
      </head>
      <body className="bg-dark-950 text-dark-50 relative">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
