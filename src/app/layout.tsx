import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, DM_Sans } from 'next/font/google'
import { AuthProvider } from '@/components/auth/AuthProvider'
import '@/styles/globals.css'

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gambit - Your Content Strategy Notebook',
  description: 'Plan your gambits. Every piece of content is a calculated move toward something larger.',
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  themeColor: '#c9a84c',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-background text-text-primary antialiased">
        <div className="grain-overlay" />
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
