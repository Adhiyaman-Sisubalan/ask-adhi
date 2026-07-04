import type { Metadata, Viewport } from 'next'
import { Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { ThemeProvider } from '@/components/ThemeProvider'
import './globals.css'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Extend under the iOS notch/home bar so env(safe-area-inset-*) works
  viewportFit: 'cover',
  // Shrink the layout when the mobile keyboard opens — keeps the input pinned above it
  interactiveWidget: 'resizes-content',
}

export const metadata: Metadata = {
  title: 'ask-adhi — Adhiyaman Sisubalan (Adhi)',
  description:
    'Adhiyaman Sisubalan, known as Adhi — software developer in Singapore. ' +
    'Ask me anything about my work, projects, and experience in agentic AI, fintech, Java, and React.',
  metadataBase: new URL('https://adhiyaman-sisubalan.com'),
  openGraph: {
    title: 'ask-adhi — Adhiyaman Sisubalan (Adhi)',
    description:
      'Terminal-style portfolio chatbot of Adhiyaman "Adhi" Sisubalan. Ask me anything about ' +
      'my work in agentic AI, fintech, and enterprise engineering — based in Singapore.',
    url: 'https://adhiyaman-sisubalan.com',
    siteName: 'ask-adhi',
    locale: 'en_SG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ask-adhi — Adhiyaman Sisubalan (Adhi)',
    description:
      "Adhiyaman 'Adhi' Sisubalan's terminal-style portfolio chatbot. Ask me anything about " +
      'my work, projects, and experience.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Adhiyaman Sisubalan',
    alternateName: 'Adhi',
    url: 'https://adhiyaman-sisubalan.com',
    jobTitle: 'Software Developer and Operations Lead',
    worksFor: {
      '@type': 'Organization',
      name: 'Crédit Agricole CIB',
    },
    description:
      'Software developer based in Singapore specialising in agentic AI engineering, ' +
      'enterprise fintech systems, MCP servers, and multi-agent pipelines.',
    knowsAbout: [
      'Agentic AI',
      'MCP Servers',
      'LangGraph',
      'Multi-agent Pipelines',
      'Enterprise Fintech',
      'Java',
      'Spring Framework',
      'React',
      'TypeScript',
      'Next.js',
    ],
    workLocation: {
      '@type': 'Place',
      name: 'Singapore',
    },
    sameAs: [
      'https://github.com/Adhiyaman-Sisubalan',
      'https://www.linkedin.com/in/adhiyaman-sisubalan/',
    ],
  }

  return (
    <html lang="en" className={`${geistMono.variable} h-full`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme before React hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',s||p);})();`,
          }}
        />
        {/* JSON-LD structured data — Person schema for Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="h-full overflow-hidden">
        {/* Server-rendered heading — crawlers that don't execute JS still see
            both name forms; screen readers get a page heading (visually hidden) */}
        <h1 className="sr-only">
          ask-adhi — Adhiyaman Sisubalan (Adhi), software developer in Singapore
        </h1>
        {/* Static fallback for non-JS agents; invisible whenever JS runs */}
        <noscript>
          <div style={{ padding: '2rem', fontFamily: 'var(--font-term)', color: 'var(--text-primary)', maxWidth: 640 }}>
            <p>
              ask-adhi is the portfolio Q&amp;A site of Adhiyaman Sisubalan, known as
              Adhi — Software Developer and Operations Lead at Crédit Agricole CIB,
              Singapore. He works on market risk systems (SIMM/Initial Margin),
              Apache Spark and Kafka data pipelines, and agentic AI engineering
              (MCP servers, LangGraph, CrewAI, RAG, Claude API).
            </p>
            <p>
              This site is an interactive chatbot and needs JavaScript. Without it,
              you can reach Adhi via{' '}
              <a href="https://www.linkedin.com/in/adhiyaman-sisubalan/">LinkedIn</a> or{' '}
              <a href="https://github.com/Adhiyaman-Sisubalan">GitHub</a>, or read{' '}
              <a href="/llms.txt">/llms.txt</a> for a plain-text summary.
            </p>
          </div>
        </noscript>
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
