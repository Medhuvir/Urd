import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Usage Dashboard — DN Creative LLC',
  description: 'AI model usage analytics across Claude and Google Gemini — Dan Nemirovsky / DN Creative LLC',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
