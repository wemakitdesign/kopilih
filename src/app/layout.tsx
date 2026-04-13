// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { AuthProvider } from '@/context/AuthContext'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Kopilih — Temukan Kafe Terbaik di Indonesia',
  description: 'Discover the best coffee shops in Indonesia, curated by vibe.',
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    title: 'Kopilih',
    description: 'Temukan kafe terbaik di Indonesia berdasarkan vibe dan estetika.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#FAF7F2',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="bg-cream font-sans text-espresso-800 antialiased">
        <AuthProvider>
          <main className="min-h-screen max-w-[430px] mx-auto relative">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  )
}