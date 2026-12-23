'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, ChevronDown, ChevronUp } from 'lucide-react'
import {
  ReversibleReveal,
  ScrollScrubHeading,
  StaggerCard,
  StaggerGrid,
} from './MotionPrimitives'
import type { CoachCardData } from '@/components/CoachCards'
import type { Locale } from '@/lib/i18n'

export function CoachCarousel({
  coaches,
  locale,
}: {
  coaches: CoachCardData[]
  locale: Locale
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)

  const activeNowCoaches = coaches.filter((c) => c.activeNow)
  const rosterCoaches = coaches.filter((c) => !c.activeNow)

  const renderCoachCard = (coach: CoachCardData, highlighted: boolean) => {
    const isOpen = expandedSlug === coach.slug
    return (
      <StaggerCard
        key={coach.slug}
        className={`group flex flex-col justify-between transition-all duration-300 ${
          highlighted
            ? 'border border-[#b4fff3]/45 bg-[#140929] shadow-[0_0_32px_rgba(180,255,243,0.1)] hover:border-[#b4fff3] hover:bg-[#190c33]'
            : 'bg-[#0d0719] hover:bg-[#140a28]'
        }`}
      >
        <div>
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#170b30]">
            {coach.photoUrl && (
              <Image
                src={coach.photoUrl}
                alt={coach.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`object-cover object-top transition-all duration-700 ease-out will-change-transform ${
                  coach.hoverPhotoUrl
                    ? 'group-hover:scale-[1.06] group-hover:opacity-0 group-focus-within:scale-[1.06] group-focus-within:opacity-0'
                    : 'group-hover:scale-105'
                } ${
                  highlighted
                    ? 'grayscale-0'
                    : 'grayscale-[20%] group-hover:grayscale-0'
                }`}
              />
            )}
            {coach.hoverPhotoUrl && (
              <Image
                src={coach.hoverPhotoUrl}
                alt={`${coach.name} hover portrait`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top opacity-0 scale-[1.08] translate-y-3 transition-all duration-700 ease-out will-change-transform group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:scale-100 group-focus-within:translate-y-0"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0719]/85 via-transparent to-transparent opacity-80" />

            {highlighted && (
              <span className="font-mono-label absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-2 bg-[#b4fff3] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0d0719] shadow-lg">
                <span className="h-2 w-2 rounded-full bg-[#0d0719] animate-pulse" />
                {locale === 'vi' ? 'ĐANG HOẠT ĐỘNG' : 'ACTIVE NOW'}
              </span>
            )}

            {coach.dupr && (
              <span className="font-mono-label absolute bottom-3 left-3.5 z-10 border border-[#b4fff3]/40 bg-[#0d0719]/90 px-2.5 py-1 text-[11px] font-bold text-[#b4fff3]">
                DUPR {coach.dupr}
              </span>
            )}
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#b4fff3]">
                {coach.name}
              </h3>
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#b4fff3]/90">
              {coach.specialty}
            </p>
            {coach.languages && (
              <p className="font-mono-label mt-2 text-[11px] text-white/50">
                {coach.languages}
              </p>
            )}
            {coach.tagline && (
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {coach.tagline}
              </p>
            )}

            <AnimatePresence initial={false}>
              {isOpen && coach.highlights && coach.highlights.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 space-y-2 overflow-hidden border-t border-white/10 pt-4 text-xs text-white/85"
                >
                  {coach.highlights.map((h, idx) => (
                    <li key={h.id || idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#b4fff3]" />
                      <span>{h.text}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="border-t border-white/10">
          {coach.highlights && coach.highlights.length > 0 ? (
            <div className="flex divide-x divide-white/10">
              <button
                type="button"
                onClick={() => setExpandedSlug(isOpen ? null : coach.slug)}
                className="flex flex-1 items-center justify-between px-5 py-3.5 font-mono-label text-[11px] font-bold uppercase tracking-widest text-white/75 transition-colors hover:bg-white/[0.04] hover:text-[#b4fff3] cursor-pointer"
              >
                <span>
                  {isOpen
                    ? locale === 'vi'
                      ? 'Thu gọn'
                      : 'Close'
                    : locale === 'vi'
                      ? 'Điểm mạnh'
                      : 'Focus areas'}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
              {highlighted && (
                <a
                  href="#book"
                  className="inline-flex items-center gap-1.5 bg-[#b4fff3] px-4 py-3.5 font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#0d0719] transition-colors hover:bg-white"
                >
                  {locale === 'vi' ? 'Đặt lịch' : 'Book'}
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : (
            highlighted && (
              <a
                href="#book"
                className="flex w-full items-center justify-between bg-[#b4fff3] px-6 py-3.5 font-mono-label text-[11px] font-bold uppercase tracking-widest text-[#0d0719] transition-colors hover:bg-white"
              >
                <span>{locale === 'vi' ? 'Đặt lịch với HLV' : 'Book Session'}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            )
          )}
        </div>
      </StaggerCard>
    )
  }

  return (
    <section
      id="coaches"
      className="scroll-mt-20 w-full border-t border-white/10 bg-[#0d0719] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ReversibleReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#b4fff3]">
                {locale === 'vi' ? '04 — Đội ngũ HLV' : '04 — Coaching Roster'}
              </span>
              <ScrollScrubHeading direction="right">
                <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {locale === 'vi' ? 'Tập cùng đúng HLV' : 'Train with the right coach'}
                </h2>
              </ScrollScrubHeading>
            </div>
            <p className="max-w-sm text-sm text-white/65">
              {locale === 'vi'
                ? 'Các HLV đang Active Now luôn sẵn sàng nhận lịch tập trực tiếp.'
                : 'Coaches marked Active Now are currently on court and available for bookings.'}
            </p>
          </div>
        </ReversibleReveal>

        {/* ROW 1: HIGHLIGHTED ACTIVE NOW COACHES (3-COLUMN ROW) */}
        {activeNowCoaches.length > 0 && (
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <div className="font-mono-label inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#b4fff3]">
                <span className="h-2 w-2 rounded-full bg-[#b4fff3] animate-pulse" />
                <span>
                  {locale === 'vi'
                    ? 'HLV ĐANG HOẠT ĐỘNG (ACTIVE NOW)'
                    : 'ACTIVE NOW — FEATURED COACHES'}
                </span>
              </div>
              <span className="font-mono-label hidden text-[11px] text-white/45 sm:inline">
                {activeNowCoaches.length}{' '}
                {locale === 'vi' ? 'HLV SẴN SÀNG' : 'AVAILABLE'}
              </span>
            </div>

            <StaggerGrid className="grid gap-5 md:grid-cols-3">
              {activeNowCoaches.map((coach) => renderCoachCard(coach, true))}
            </StaggerGrid>
          </div>
        )}

        {/* ROW 2: OTHER ACTIVE ROSTER COACHES */}
        {rosterCoaches.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between border-t border-white/10 pt-8">
              <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-white/55">
                {locale === 'vi' ? 'ĐỘI NGŨ HLV KHÁC' : 'FULL COACHING TEAM'}
              </span>
            </div>
            <StaggerGrid className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {rosterCoaches.map((coach) => renderCoachCard(coach, false))}
            </StaggerGrid>
          </div>
        )}
      </div>
    </section>
  )
}
