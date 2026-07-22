import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EcoVibe — Eco Products Fan Club Europe',
  description:
    'EcoVibe is a fan club dedicated to creating and sharing sustainable eco products across Europe. Join our green movement today.',
  keywords: ['eco products', 'sustainable', 'green', 'Europe', 'eco club', 'ecovibe'],
  icons: {
    icon: '/images/ecovibe-logo.png',
    apple: '/images/ecovibe-logo.png',
  },
  openGraph: {
    title: 'EcoVibe — Eco Products Fan Club Europe',
    description: 'Creating sustainable eco products across Europe. Join the green movement.',
    siteName: 'EcoVibe',
    locale: 'en_EU',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2d7a2d',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#f8f5ef]">
      <body className="antialiased">{children}</body>
    </html>
  )
}
