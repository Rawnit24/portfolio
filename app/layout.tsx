import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import '@/styles/globals.css'
import SmoothScroll from '@/components/SmoothScroll'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ronitdas.dev'),
  title: {
    default: 'Ronit Das | Software Developer | Graphics Programming | AI Systems',
    template: '%s | Ronit Das',
  },
  description:
    'Computer Science Undergraduate specializing in Gaming Technology, AI systems, graphics programming, interactive software, and real-time 3D simulations.',
  authors: [{ name: 'Ronit Das', url: 'https://ronitdas.dev' }],
  creator: 'Ronit Das',
  publisher: 'Ronit Das',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ronitdas.dev',
    title: 'Ronit Das | Software Developer | Graphics Programming | AI Systems',
    description:
      'Computer Science Undergraduate specializing in Gaming Technology, AI systems, graphics programming, interactive software, and real-time 3D simulations.',
    siteName: 'Ronit Das Portfolio',
    images: [
      {
        url: '/images/project-stage-1.png',
        width: 1200,
        height: 630,
        alt: 'Ronit Das Portfolio Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ronit Das | Software Developer | Graphics Programming | AI Systems',
    description:
      'Computer Science Undergraduate specializing in Gaming Technology, AI systems, graphics programming, interactive software, and real-time 3D simulations.',
    images: ['/images/project-stage-1.png'],
    creator: '@Rawnit24',
  },
  manifest: '/manifest.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Person & WebSite JSON-LD structured data schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://ronitdas.dev/#person',
        'name': 'Ronit Das',
        'jobTitle': 'Software Developer',
        'description': 'Computer Science undergraduate specializing in Gaming Technology, AI systems, graphics programming, and interactive software.',
        'url': 'https://ronitdas.dev',
        'sameAs': [
          'https://www.linkedin.com/in/ronit-das-63679830b/',
          'https://github.com/Rawnit24'
        ],
        'email': 'ronitdas34@gmail.com',
        'almaMater': {
          '@type': 'EducationalOrganization',
          'name': 'SRM Institute of Science & Technology'
        }
      },
      {
        '@type': 'WebSite',
        '@id': 'https://ronitdas.dev/#website',
        'url': 'https://ronitdas.dev',
        'name': 'Ronit Das - Portfolio',
        'publisher': {
          '@id': 'https://ronitdas.dev/#person'
        }
      }
    ]
  }

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="bg-background text-foreground antialiased min-h-screen selection:bg-accent selection:text-white">
        {/* Structured JSON-LD Injection */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <div className="relative flex min-h-screen flex-col">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  )
}
