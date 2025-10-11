import type { Metadata } from 'next'
import { Inter, Vazirmatn } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { getPrivateConfig } from '@/lib/config-file'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const vazirmatn = Vazirmatn({ subsets: ['arabic'], variable: '--font-vazirmatn' })

export async function generateMetadata(): Promise<Metadata> {
  const config = getPrivateConfig()
  
  return {
    title: 'Adventurease - Adventure Planning Platform',
    description: 'Discover trails, plan trips, track adventures, and connect with fellow outdoor enthusiasts.',
    keywords: ['hiking', 'trails', 'adventure', 'outdoor', 'backpacking', 'GPX'],
    authors: [{ name: 'Adventurease Team' }],
    openGraph: {
      title: 'Adventurease - Adventure Planning Platform',
      description: 'Discover trails, plan trips, track adventures, and connect with fellow outdoor enthusiasts.',
      type: 'website',
      locale: config.DEFAULT_LOCALE === 'fa' ? 'fa_IR' : 'en_US',
      url: `https://${config.DOMAIN}`,
    },
    alternates: {
      canonical: `https://${config.DOMAIN}`,
    },
    manifest: '/manifest.json',
    icons: {
      icon: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
    other: {
      'server-region': config.SERVER_REGION,
    },
  }
}

export default async function RootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const config = getPrivateConfig()
  const messages = await getMessages()
  const effectiveLocale = locale || config.DEFAULT_LOCALE

  return (
    <html 
      lang={effectiveLocale} 
      className={`${inter.variable} ${vazirmatn.variable}`} 
      dir={effectiveLocale === 'fa' ? 'rtl' : 'ltr'}
    >
      <head>
        <meta name="server-region" content={config.SERVER_REGION} />
      </head>
      <body className="min-h-screen bg-futuristic-background-primary font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
