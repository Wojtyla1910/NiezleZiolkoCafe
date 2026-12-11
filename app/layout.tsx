import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ConceptBanner from '@/components/ConceptBanner'

export const metadata: Metadata = {
  title: 'Niezłe Ziółko Cafe – projekt koncepcyjny Webbly',
  description: 'Projekt koncepcyjny strony kawiarni przygotowany przez Webbly z własnej inicjatywy. To nie jest oficjalna strona lokalu.',
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Niezłe Ziółko Cafe – projekt koncepcyjny Webbly',
    description: 'Projekt koncepcyjny strony kawiarni przygotowany przez Webbly. To nie jest oficjalna strona lokalu.',
    type: 'website',
    locale: 'pl_PL',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-warm-cream text-gray-900 font-sans">
        <ConceptBanner />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
