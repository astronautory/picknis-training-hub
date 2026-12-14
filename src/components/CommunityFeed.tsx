'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import { UI_COPY, type Locale } from '@/lib/i18n'

export interface EventCardData {
  id: string | number
  slug: string
  title: string
  type: 'tournament' | 'round-robin' | 'social' | 'workshop' | 'news'
  status: 'upcoming' | 'ongoing' | 'past'
  eventDate?: string | null
  location?: string | null
  excerpt: string
  coverUrl?: string | null
}

export function CommunityFeed({
  events,
  locale,
}: {
  events: EventCardData[]
  locale: Locale
}) {
  const [filter, setFilter] = useState<'all' | EventCardData['type']>('all')
  const t = UI_COPY[locale]

  const filters: { key: 'all' | EventCardData['type']; label: string }[] = [
    { key: 'all', label: t.community.filterAll },
    { key: 'tournament', label: t.community.filterTournament },
    { key: 'round-robin', label: t.community.filterRoundRobin },
    { key: 'social', label: t.community.filterSocial },
    { key: 'workshop', label: t.community.filterWorkshop },
    { key: 'news', label: t.community.filterNews },
  ]

  const filtered = filter === 'all' ? events : events.filter((e) => e.type === filter)

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              filter === f.key
                ? 'bg-[#b4fff3] text-[#170b30]'
                : 'border border-white/20 bg-white/5 text-white/80 hover:border-[#b4fff3]/60 hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-white/15 bg-white/5 p-10 text-center text-sm text-white/70">
          {t.community.noEvents}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/community/${item.slug}`}
              className="group stripe-surface flex flex-col justify-between border border-black/10 text-[#170b30] transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#221144]">
                  {item.coverUrl ? (
                    <Image
                      src={item.coverUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-lg font-bold text-[#b4fff3]/50">
                      PICKNIS
                    </div>
                  )}
                  <div className="absolute left-3 top-3 flex gap-2">
                    <span className="bg-[#170b30] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#b4fff3]">
                      {t.community.typeLabels[item.type]}
                    </span>
                    <span className="bg-[#b4fff3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#170b30]">
                      {t.community.statusLabels[item.status]}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5d556b]">
                    {item.eventDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#7540e6]" />
                        {new Date(item.eventDate).toLocaleDateString(
                          locale === 'vi' ? 'vi-VN' : 'en-US',
                          { year: 'numeric', month: 'short', day: 'numeric' },
                        )}
                      </span>
                    )}
                    {item.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#7540e6]" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold tracking-tight group-hover:text-[#311273]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4b4458]">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#311273]">
                <span>{t.cta.viewDetails}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
