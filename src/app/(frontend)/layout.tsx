import React from 'react'
import type { Metadata } from 'next'
import { Anton, Barlow_Condensed } from 'next/font/google'
import './styles.css'
import { OnePageNav } from '@/components/onepage/OnePageNav'
import { Footer } from '@/components/Footer'
import { WhatsappFloat } from '@/components/WhatsappFloat'
import { getServerLocale } from '@/lib/locale-server'
import { getSiteData } from '@/lib/cms'

const anton = Anton({
  subsets: ['latin', 'vietnamese'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin', 'vietnamese'],
  weight: ['600', '700', '800'],
  variable: '--font-condensed',
  display: 'swap',
})

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const { siteSettings } = await getSiteData(locale)
  return {
    title: siteSettings.seoTitle || 'Picknis Training Hub | Pickleball Vietnam',
    description:
      siteSettings.seoDescription ||
      'Picknis Training Hub | Pickleball Vietnam — Structured coaching, fair tournaments, and community play.',
    icons: {
      icon: '/images/favicon.png',
    },
  }
}

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getServerLocale()
  const { siteSettings } = await getSiteData(locale)

  return (
    <html
      lang={locale}
      className={`${anton.variable} ${barlowCondensed.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#0d0719] text-white selection:bg-[#b4fff3] selection:text-[#0d0719]">
        <OnePageNav locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} siteSettings={siteSettings} />
        <WhatsappFloat
          locale={locale}
          whatsappNumber={siteSettings.whatsappNumber}
          whatsappPrefill={siteSettings.whatsappPrefill}
          enabled={siteSettings.showFloatingWhatsapp}
        />
      </body>
    </html>
  )
}
