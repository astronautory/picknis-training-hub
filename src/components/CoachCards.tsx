'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, ChevronUp, Globe, Award } from 'lucide-react'
import { UI_COPY, type Locale } from '@/lib/i18n'

export interface CoachCardData {
  id: string | number
  slug: string
  name: string
  specialty: string
  tagline?: string | null
  dupr?: string | null
  languages?: string | null
  highlights?: { text: string; id?: string | null }[] | null
  photoUrl?: string | null
  hoverPhotoUrl?: string | null
  activeNow?: boolean | null
}

export function CoachCards({
  coaches,
  locale,
}: {
  coaches: CoachCardData[]
  locale: Locale
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(coaches[0]?.slug || null)
  const t = UI_COPY[locale]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {coaches.map((coach) => {
        const isOpen = expandedSlug === coach.slug
        return (
          <article
            key={coach.slug}
            className="stripe-surface flex flex-col justify-between border border-black/10 text-[#170b30]"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#221144]">
                {coach.photoUrl ? (
                  <Image
                    src={coach.photoUrl}
                    alt={coach.name}
                    fill
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-3xl font-black italic text-[#b4fff3]/40">
                    {coach.name}
                  </div>
                )}
                {coach.dupr && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#170b30]/90 px-2.5 py-1 text-xs font-bold text-[#b4fff3]">
                    <Award className="h-3.5 w-3.5" />
                    {t.development.duprLabel} {coach.dupr}
                  </span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold tracking-tight">{coach.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#311273]">{coach.specialty}</p>

                {coach.languages && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#5d556b]">
                    <Globe className="h-3.5 w-3.5 text-[#7540e6]" />
                    {t.development.languagesLabel}: {coach.languages}
                  </p>
                )}

                {coach.tagline && (
                  <p className="mt-3 text-sm leading-relaxed text-[#4b4458]">
                    {coach.tagline}
                  </p>
                )}

                {isOpen && coach.highlights && coach.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-black/10 pt-4 text-sm text-[#2c253a]">
                    {coach.highlights.map((h, idx) => (
                      <li key={h.id || idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#7540e6]" />
                        <span>{h.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {coach.highlights && coach.highlights.length > 0 && (
              <div className="border-t border-black/10 px-6 py-3">
                <button
                  type="button"
                  onClick={() => setExpandedSlug(isOpen ? null : coach.slug)}
                  className="inline-flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-[#311273] hover:text-[#7540e6] cursor-pointer"
                >
                  <span>
                    {isOpen
                      ? locale === 'vi'
                        ? 'Thu gọn'
                        : 'Show less'
                      : `${t.cta.viewDetails} >>`}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
