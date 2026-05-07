import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LocalBusinessSchema } from '@/components/schema-org'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800", "900"]
});

export const metadata: Metadata = {
  title: 'Service Roți & Vulcanizare București | Schimb Anvelope, Hotel Anvelope',
  description: 'Service anvelope profesional în București. Vulcanizare auto, schimb anvelope, hotel anvelope, echilibrare roți și reparații pană. 4 locații în Sectoarele 2 și 5.',
  keywords: 'vulcanizare bucuresti, schimb anvelope bucuresti, hotel anvelope, reparatii pana, echilibrare roti, service roti bucuresti, sector 2, sector 5',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Service Roți & Vulcanizare București',
    description: 'Service anvelope profesional în București. Vulcanizare, schimb anvelope, hotel anvelope.',
    locale: 'ro_RO',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro" className="bg-background">
      <head>
        <LocalBusinessSchema />
      </head>
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
