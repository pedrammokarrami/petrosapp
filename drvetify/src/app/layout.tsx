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
    title: 'Drvetify - Pet Care Management Platform',
    description: 'Connect with veterinarians, manage your pet\'s health records, and keep your furry friends safe and healthy.',
    keywords: ['pet care', 'veterinarian', 'pet health', 'animal care', 'pet management'],
    authors: [{ name: 'Drvetify Team' }],
    openGraph: {
      title: 'Drvetify - Pet Care Management Platform',
      description: 'Connect with veterinarians, manage your pet\'s health records, and keep your furry friends safe and healthy.',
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
      <body className="min-h-screen bg-background font-sans antialiased">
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

