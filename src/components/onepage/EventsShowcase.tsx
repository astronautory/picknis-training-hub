'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { ArrowRight, Calendar, MapPin, MessageCircle, X } from 'lucide-react'
import { ReversibleReveal, ScrollScrubHeading } from './MotionPrimitives'
import { UI_COPY, type Locale } from '@/lib/i18n'
import { buildWhatsappUrl } from '@/lib/urls'

export interface OnePageEventItem {
  id: string | number
  slug: string
  title: string
  type: 'tournament' | 'round-robin' | 'social' | 'workshop' | 'news'
  status: 'upcoming' | 'ongoing' | 'past'
  eventDate?: string | null
  location?: string | null
  excerpt: string
  content?: unknown
  coverUrl?: string | null
  registrationLink?: string | null
}

export function EventsShowcase({
  events,
  locale,
  whatsappNumber,
}: {
  events: OnePageEventItem[]
  locale: Locale
  whatsappNumber?: string | null
}) {
  const [filter, setFilter] = useState<'all' | OnePageEventItem['type']>('all')
  const [activeEvent, setActiveEvent] = useState<OnePageEventItem | null>(null)
  const t = UI_COPY[locale]

  const filters: { key: 'all' | OnePageEventItem['type']; label: string }[] = [
    { key: 'all', label: t.community.filterAll },
    { key: 'tournament', label: t.community.filterTournament },
    { key: 'round-robin', label: t.community.filterRoundRobin },
    { key: 'social', label: t.community.filterSocial },
    { key: 'workshop', label: t.community.filterWorkshop },
  ]

  const filtered = filter === 'all' ? events : events.filter((e) => e.type === filter)

  return (
    <section
      id="community"
      className="scroll-mt-20 w-full bg-[#f5f4f8] py-20 text-[#0d0719] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ReversibleReveal>
          <div className="flex flex-col gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.22em] text-[#311273]">
                {locale === 'vi' ? '05 — Sự kiện & Cộng đồng (CMS)' : '05 — Events & Community (CMS)'}
              </span>
              <ScrollScrubHeading direction="left">
                <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {t.sections.eventsTitle}
                </h2>
              </ScrollScrubHeading>
              <p className="mt-2 max-w-xl text-sm text-[#453d56] sm:text-base">
                {t.sections.eventsSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const active = filter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    className={`relative border px-4 py-2 font-mono-label text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0d0719] text-white'
                        : 'border-black/15 bg-white text-[#453d56] hover:border-black/40 hover:text-[#0d0719]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="events-filter-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#0d0719]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 border border-black/10 bg-white p-10 text-center text-sm text-[#453d56]">
              {t.community.noEvents}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((ev) => (
                <motion.button
                  key={ev.slug}
                  type="button"
                  layout
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setActiveEvent(ev)}
                  className="group flex flex-col justify-between border border-black/10 bg-white text-left transition-shadow hover:border-[#311273] hover:shadow-xl cursor-pointer"
                >
                  <div className="w-full">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#170b30]">
                      {ev.coverUrl && (
                        <Image
                          src={ev.coverUrl}
                          alt={ev.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="font-mono-label bg-[#0d0719] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#b4fff3]">
                          {t.community.typeLabels[ev.type]}
                        </span>
                        <span className="font-mono-label bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0d0719]">
                          {t.community.statusLabels[ev.status]}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      {ev.eventDate && (
                        <span className="font-mono-label inline-flex items-center gap-1.5 text-[11px] font-medium text-[#311273]">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(ev.eventDate).toLocaleDateString(
                            locale === 'vi' ? 'vi-VN' : 'en-US',
                            { year: 'numeric', month: 'short', day: 'numeric' },
                          )}
                        </span>
                      )}
                      <h3 className="font-display mt-2 text-lg font-bold text-[#0d0719] group-hover:text-[#311273]">
                        {ev.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#453d56]">
                        {ev.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between border-t border-black/10 px-5 py-3.5 font-mono-label text-[11px] font-bold uppercase tracking-widest text-[#311273]">
                    <span>{t.cta.viewDetails}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </ReversibleReveal>
      </div>

      {/* Native Event Detail Modal */}
      <AnimatePresence>
        {activeEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setActiveEvent(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeEvent.title}
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#0d0719] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] w-full bg-[#170b30]">
                {activeEvent.coverUrl && (
                  <Image
                    src={activeEvent.coverUrl}
                    alt={activeEvent.title}
                    fill
                    className="object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-black/75 text-white hover:bg-black cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-label bg-[#b4fff3] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0d0719]">
                    {t.community.typeLabels[activeEvent.type]}
                  </span>
                  {activeEvent.eventDate && (
                    <span className="font-mono-label inline-flex items-center gap-1.5 text-xs text-white/70">
                      <Calendar className="h-3.5 w-3.5 text-[#b4fff3]" />
                      {new Date(activeEvent.eventDate).toLocaleDateString(
                        locale === 'vi' ? 'vi-VN' : 'en-US',
                        { year: 'numeric', month: 'long', day: 'numeric' },
                      )}
                    </span>
                  )}
                  {activeEvent.location && (
                    <span className="font-mono-label inline-flex items-center gap-1.5 text-xs text-white/70">
                      <MapPin className="h-3.5 w-3.5 text-[#b4fff3]" />
                      {activeEvent.location}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight">
                  {activeEvent.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#b4fff3]/90">
                  {activeEvent.excerpt}
                </p>

                {Boolean(activeEvent.content) && (
                  <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/80">
                    <RichText data={activeEvent.content as never} />
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <a
                    href="#book"
                    onClick={() => setActiveEvent(null)}
                    className="inline-flex items-center gap-2 bg-[#b4fff3] px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#0d0719] hover:bg-white"
                  >
                    {t.cta.registerEvent}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={buildWhatsappUrl(
                      whatsappNumber || '84938737748',
                      locale === 'vi'
                        ? `Chào Picknis! Mình muốn hỏi về "${activeEvent.title}".`
                        : `Hi Picknis! I'd like to inquire about "${activeEvent.title}".`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 bg-white/5 px-5 py-3 text-xs font-bold uppercase tracking-widest text-white hover:border-[#b4fff3] hover:text-[#b4fff3]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#b4fff3]" />
                    WhatsApp DM
                  </a>
                  <Link
                    href={`/community/${activeEvent.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-3 font-mono-label text-xs text-white/60 hover:text-white"
                  >
                    {locale === 'vi' ? 'Mở link riêng' : 'Permalink'} →
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
