import type { Metadata } from 'next'
import './globals.css'

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.APP_URL ||
  'https://purchase-tracker-kappa-lovat.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Purchase tracker — what you bought and what you want',
    template: '%s · Purchase tracker',
  },
  description:
    'Personal purchase control for individuals and couples. Track what you bought and what you want, with receipt and product photos — not another spreadsheet.',
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Purchase tracker',
    title: 'Purchase tracker — what you bought and what you want',
    description:
      'Keep buys and wishlists in one place, anchored by receipt and product photos. Built for individuals and couples.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purchase tracker — what you bought and what you want',
    description:
      'Personal purchase control with photos: what you bought, what you want — without the spreadsheet.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700;800;900&family=DM+Mono:wght@400;500;700&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
