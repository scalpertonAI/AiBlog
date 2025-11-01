import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'AI Insider | Gen Z AI Blog',
  description: 'Your go-to source for the latest AI trends, tools, and insights for Gen Z',
  keywords: ['AI', 'Artificial Intelligence', 'Gen Z', 'Technology', 'Machine Learning', 'ChatGPT'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
