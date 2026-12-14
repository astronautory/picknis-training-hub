'use client'

import React from 'react'
import { motion } from 'motion/react'
import type { Locale } from '@/lib/i18n'

export interface PartnerMarqueeItem {
  name: string
  logoUrl?: string | null
}

const DEFAULT_PARTNER_LOGOS: PartnerMarqueeItem[] = [
  { name: 'AirFly', logoUrl: '/images/partners/airfly.png' },
  { name: 'CRBN', logoUrl: '/images/partners/crbn.png' },
  { name: 'Apple Watch', logoUrl: '/images/partners/apple-watch.png' },
  { name: 'Skechers', logoUrl: '/images/partners/skechers.png' },
  { name: 'RPM', logoUrl: '/images/partners/rpm.png' },
  { name: 'Gyu Shige', logoUrl: '/images/partners/gyu-shige.png' },
  { name: 'Franklin', logoUrl: '/images/partners/franklin.png' },
  { name: 'Coca-Cola', logoUrl: '/images/partners/coca-cola.png' },
  { name: 'Plusssz', logoUrl: '/images/partners/plusssz.png' },
  { name: 'Sushi Hokkaido Sachi', logoUrl: '/images/partners/sushi-hokkaido-sachi.png' },
  { name: 'Jogarbola', logoUrl: '/images/partners/jogarbola.png' },
  { name: 'Holbrook', logoUrl: '/images/partners/holbrook.png' },
]

export function GrayscalePartnerMarquee({
  locale,
  partners,
}: {
  locale: Locale
  partners: PartnerMarqueeItem[]
}) {
  const items =
    partners.length > 0
      ? partners.map((p) => {
          const fallback = DEFAULT_PARTNER_LOGOS.find(
            (d) => d.name.toLowerCase() === p.name.toLowerCase(),
          )
          return {
            name: p.name,
            logoUrl: p.logoUrl || fallback?.logoUrl || null,
          }
        })
      : DEFAULT_PARTNER_LOGOS

  const repeated = [...items, ...items]

  return (
    <section
      id="partners"
      className="w-full border-y border-white/10 bg-[#0a0514] py-8 sm:py-10 select-none"
    >
      <div className="mx-auto mb-6 flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <span className="font-mono-label text-[11px] uppercase tracking-[0.24em] text-white/45">
          {locale === 'vi' ? 'ĐỐI TÁC ĐỒNG HÀNH' : 'OUR PARTNERS'}
        </span>
        <span className="font-mono-label hidden text-[11px] text-white/30 sm:inline">
          {items.length} BRANDS
        </span>
      </div>

      <div className="w-full overflow-hidden">
        <div className="animate-marquee-slow items-center gap-14 sm:gap-20">
          {repeated.map((partner, idx) => (
            <motion.div
              key={`${partner.name}-${idx}`}
              whileHover={{ scale: 1.06, opacity: 1 }}
              className="flex h-11 shrink-0 items-center justify-center opacity-65 grayscale transition-all duration-300 hover:opacity-100"
            >
              {partner.logoUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  className="h-7 w-auto max-w-[160px] object-contain sm:h-9"
                  loading="lazy"
                />
              ) : (
                <span className="font-display whitespace-nowrap text-sm font-bold uppercase tracking-widest text-zinc-400">
                  {partner.name}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
