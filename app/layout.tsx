import type { Metadata } from 'next'
import { HOME_HERO_IMAGE } from '@/lib/locations-data'
import { GOOGLE_SITE_VERIFICATION } from '@/lib/analytics-config'
import { absoluteUrl, SECTORS_LABEL, SITE_ICON_PATH, SITE_NAME, SITE_URL } from '@/lib/site-seo'
import { Inter, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AnalyticsTracking } from '@/components/analytics-tracking'
import { HomePageSchemas } from '@/components/schema-org'
import { CookieConsent } from '@/components/cookie-consent'
import { MarketingAnalytics } from '@/components/marketing-analytics'
import { ConsentModeInit } from '@/components/marketing-analytics-scripts'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Vulcanizare, Schimb Anvelope și Service Roți`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Service anvelope profesional în București. Vulcanizare auto, schimb anvelope, hotel anvelope, echilibrare roți și reparații pană. 4 locații în ${SECTORS_LABEL}.`,
  keywords:
    'vulcanizare bucuresti, vulcanizare roti bucuresti, service roti bucuresti, schimb anvelope bucuresti, echilibrare roti bucuresti, hotel anvelope, reparatii pana, vulcanizare cafy, sector 2, sector 3, sector 5, militari, chiajna',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      {
        url: SITE_ICON_PATH,
        type: 'image/svg+xml',
      },
    ],
    shortcut: SITE_ICON_PATH,
    apple: [
      {
        url: SITE_ICON_PATH,
        type: 'image/svg+xml',
      },
    ],
  },
  openGraph: {
    title: SITE_NAME,
    description:
      'Vulcanizare, schimb anvelope, hotel anvelope, îndreptare jante, echilibrare roți și reparații pană în București.',
    url: absoluteUrl('/'),
    siteName: SITE_NAME,
    images: [
      {
        url: HOME_HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: `Servicii de anvelope în ${SECTORS_LABEL}, cu 4 locații în București.`,
    images: [HOME_HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro" className="bg-background">
      <head>
        <ConsentModeInit />
        <HomePageSchemas />
      </head>
      <body className={`${inter.variable} ${montserrat.variable} overflow-x-hidden font-sans antialiased`}>
        <a
          href="#page-main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Sari la conținut
        </a>
        {children}
        <CookieConsent />
        <MarketingAnalytics />
        <AnalyticsTracking />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
