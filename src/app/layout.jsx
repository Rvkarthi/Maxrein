import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'
import { ClientShell } from '../components/layout/ClientShell'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
})

export const metadata = {
  title: 'Maxrein Software Solutions — We build software that moves business',
  description:
    'Maxrein Software Solutions crafts web platforms, mobile apps, AI solutions, and intuitive digital products with modern engineering and motion.',
  openGraph: {
    title: 'Maxrein Software Solutions',
    description:
      'Innovative software solutions, modern digital products, and GSAP-crafted web experiences.',
    type: 'website',
    locale: 'en_US',
    images: ['/media/hero-ribbon.webp'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-bg text-ink antialiased overflow-x-hidden">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  )
}
