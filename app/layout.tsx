import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' })

export const viewport: Viewport = {
  themeColor: '#0f1a2e',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Business & IT Solutions SRL — Java & Scala Backend, AI Automation & Landing Pages',
  description:
    'Enterprise Java & Scala backend engineers. AI-powered automation, high-performance microservices, cloud DevOps, and conversion-focused landing pages for construction, iGaming, fintech & SMBs.',
  keywords: [
    'Java backend',
    'Scala backend',
    'microservices',
    'API development',
    'cloud DevOps',
    'AI automation',
    'LLM integration',
    'RAG pipeline',
    'machine learning',
    'intelligent chatbots',
    'landing page design',
    'construction landing pages',
    'iGaming development',
    'betting software backend',
    'conversion optimization',
    'performance tuning',
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://businessit.example/' },
  openGraph: {
    title: 'Business & IT Solutions SRL — Java & Scala Backend, AI Automation & Landing Pages',
    description:
      'Enterprise Java & Scala backend engineers. AI-powered automation, high-performance microservices, cloud DevOps, and conversion-focused landing pages for construction, iGaming, fintech & SMBs.',
    url: 'https://businessit.example/',
    siteName: 'Business & IT Solutions SRL',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://businessit.example/og-image.webp', width: 1200, height: 630, alt: 'Business & IT Solutions SRL' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business & IT Solutions SRL — Backend, AI & Landing Pages',
    description:
      'Enterprise Java & Scala backend engineers. AI-powered automation, high-performance microservices, cloud DevOps, and conversion-focused landing pages.',
    images: ['https://businessit.example/og-image.webp'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Business & IT Solutions SRL',
      url: 'https://businessit.example/',
      logo: 'https://businessit.example/logo.webp',
      telephone: '+00-000-000-0000',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'City',
        addressCountry: 'Country',
      },
      sameAs: [
        'https://linkedin.com/company/businessit-solutions',
        'https://github.com/businessit-solutions',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'contact@bitsoluctions.com',
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'Service',
      name: 'Backend Development',
      provider: { '@type': 'Organization', name: 'Business & IT Solutions SRL' },
      description: 'Enterprise-grade Java & Scala backend engineering, microservices architecture, REST & gRPC APIs, and Kafka event streaming.',
      serviceType: 'Software Development',
    },
    {
      '@type': 'Service',
      name: 'Cloud & DevOps',
      provider: { '@type': 'Organization', name: 'Business & IT Solutions SRL' },
      description: 'CI/CD pipelines, Docker, Kubernetes, Terraform, AWS & GCP cloud infrastructure, monitoring and observability.',
      serviceType: 'Cloud Infrastructure',
    },
    {
      '@type': 'Service',
      name: 'AI & Intelligent Automation',
      provider: { '@type': 'Organization', name: 'Business & IT Solutions SRL' },
      description: 'Production-ready AI integrations including LLM-powered chatbots, RAG pipelines, document processing, and ML inference APIs.',
      serviceType: 'Artificial Intelligence',
    },
    {
      '@type': 'Service',
      name: 'Landing Page Design',
      provider: { '@type': 'Organization', name: 'Business & IT Solutions SRL' },
      description: 'Conversion-focused responsive landing pages with SEO optimization, A/B testing, and performance tuning.',
      serviceType: 'Web Design',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="canonical" href="https://businessit.example/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
