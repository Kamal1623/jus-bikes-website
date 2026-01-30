import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: "JUS' BIKES - Multi Brand Two Wheelers | Chennai",
  description: 'Buy new and used bikes in Chennai. Sales, exchange, finance, insurance services. Visit our showroom at Nanganallur. Call 098415 76000',
  keywords: 'bikes chennai, used bikes, new bikes, bike exchange, bike finance, two wheelers chennai, nanganallur bikes',
  openGraph: {
    title: "JUS' BIKES - Multi Brand Two Wheelers",
    description: 'Buy new and used bikes in Chennai',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
