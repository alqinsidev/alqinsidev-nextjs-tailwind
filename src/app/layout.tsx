import React from 'react'
import type { Metadata } from 'next'
import { GoogleTagManager } from '@next/third-parties/google'
import { Montserrat, JetBrains_Mono } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import './globals.css'
import Navbar from '@/components/navbar/navbar'
import Footer from '@/components/footer/footer'
import MavisConfirmModal from '@/components/ui/MavisConfirmModal'

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-montserrat',
})

const jetbrainsMono = JetBrains_Mono({
  weight: ['500', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://alqinsidev.net'),
  alternates: {
    canonical: './',
  },
  title: {
    template: '%s | Padlan Alqinsi',
    default: 'Padlan Alqinsi | Senior Full-Stack AI Engineer',
  },
  description:
    'Senior Full-Stack AI Engineer building LLM and RAG systems, Go and Python backends, and Next.js web apps.',
  openGraph: {
    title: 'Padlan Alqinsi | Senior Full-Stack AI Engineer',
    description:
      'Senior Full-Stack AI Engineer building LLM and RAG systems, Go and Python backends, and Next.js web apps.',
    url: 'https://alqinsidev.net',
    siteName: 'Padlan Alqinsi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Padlan Alqinsi | Senior Full-Stack AI Engineer',
    description:
      'Senior Full-Stack AI Engineer building LLM and RAG systems, Go and Python backends, and Next.js web apps.',
  },
}

const gaId = process.env.NEXT_PUBLIC_GA_ID
const cfBeaconToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en'>
      {gaId && <GoogleTagManager gtmId={gaId} />}
      <head>
        <meta
          name='google-site-verification'
          content='xj216UYIB7vh92OXrvro-OBv-R6X13ju5xw87JhdTiM'
        />
        {cfBeaconToken && (
          <script
            defer
            src='https://static.cloudflareinsights.com/beacon.min.js'
            data-cf-beacon={`{"token": "${cfBeaconToken}"}`}
          ></script>
        )}
      </head>
      <body
        className={`${montserrat.className} ${montserrat.variable} ${jetbrainsMono.variable} bg-white text-gray-800 antialiased`}
      >
        <MotionConfig reducedMotion='user'>
          <Navbar />
          {children}
          <Footer />
          <MavisConfirmModal />
        </MotionConfig>
      </body>
    </html>
  )
}
