'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight, Check } from 'lucide-react'
import {
  ReversibleReveal,
  ScrollParallaxFrame,
  ScrollScrubHeading,
} from './MotionPrimitives'
import type { Locale } from '@/lib/i18n'

export interface ProgramItem {
  slug: string
  title: string
  badge?: string | null
  summary: string
  priceLabel?: string | null
  features: string[]
  imageUrl: string | null
}

export function ProgramShowcase({
  locale,
  programs,
}: {
  locale: Locale
  programs: ProgramItem[]
}) {
  const [activeSlug, setActiveSlug] = useState(programs[0]?.slug || '')
  const current = programs.find((p) => p.slug === activeSlug) || programs[0]

  if (!current) return null

  const handleSelectAndBook = (programTitle: string) => {
    window.dispatchEvent(
      new CustomEvent('picknis:select-program', { detail: programTitle }),
    )
    const bookEl = document.getElementById('book')
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="programs"
      className="scroll-mt-20 w-full border-t border-white/10 bg-[#130826] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ReversibleReveal>
          <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#b4fff3]">
                {locale === 'vi' ? '03 — Chương trình' : '03 — Training Programs'}
              </span>
              <ScrollScrubHeading direction="left">
                <h2 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  {locale === 'vi' ? 'Chọn lộ trình tập' : 'Choose your track'}
                </h2>
              </ScrollScrubHeading>
            </div>

            <div className="flex flex-wrap gap-2">
              {programs.map((p, idx) => {
                const active = p.slug === current.slug
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setActiveSlug(p.slug)}
                    className={`relative border px-4 py-2.5 font-mono-label text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'border-[#b4fff3] text-[#0d0719]'
                        : 'border-white/15 bg-transparent text-white/75 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="program-active-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 bg-[#b4fff3]"
                      />
                    )}
                    <span className="relative z-10">
                      0{idx + 1} · {p.title}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </ReversibleReveal>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-stretch border border-white/15 bg-[#0d0719] lg:grid-cols-12"
            >
              <ScrollParallaxFrame className="aspect-[16/10] bg-[#1b0e36] lg:col-span-6 lg:aspect-auto lg:min-h-[440px]">
                {current.imageUrl && (
                  <Image
                    src={current.imageUrl}
                    alt={current.title}
                    fill
                    className="object-cover object-[50%_25%]"
                  />
                )}
                {current.badge && (
                  <span className="font-mono-label absolute left-5 top-5 z-10 bg-[#b4fff3] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0d0719]">
                    {current.badge}
                  </span>
                )}
              </ScrollParallaxFrame>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12">
                <div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {current.title}
                  </h3>
                  {current.priceLabel && (
                    <p className="font-mono-label mt-3 inline-block border border-[#b4fff3]/35 bg-[#b4fff3]/10 px-3 py-1 text-xs font-semibold text-[#b4fff3]">
                      {current.priceLabel}
                    </p>
                  )}
                  <p className="mt-4 text-base leading-relaxed text-white/75">
                    {current.summary}
                  </p>

                  {current.features.length > 0 && (
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-white/90">
                      {current.features.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b4fff3]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleSelectAndBook(current.title)}
                    className="inline-flex items-center gap-2 bg-[#b4fff3] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#0d0719] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white cursor-pointer"
                  >
                    {locale === 'vi' ? 'Đăng ký gói này' : 'Book This Program'}
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
