import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const geistMono = GeistMono

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'Finance Dashboard',
  description: 'Finance Dashboard',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <div className="h-0.5 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 fixed top-0 left-0 right-0 z-50" />
        {children}
        <Toaster />
      </body>
    </html>
  )
}
