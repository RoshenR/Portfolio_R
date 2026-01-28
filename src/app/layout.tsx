import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Ricardo | Developpeur Web Full-Stack',
  description: 'Portfolio de Ricardo, developpeur web full-stack passione par la creation d\'experiences web modernes et performantes.',
  keywords: ['developpeur web', 'full-stack', 'react', 'next.js', 'typescript', 'portfolio'],
  authors: [{ name: 'Ricardo' }],
  openGraph: {
    title: 'Ricardo | Developpeur Web Full-Stack',
    description: 'Portfolio de Ricardo, developpeur web full-stack',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
