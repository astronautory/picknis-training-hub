'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { ReversibleReveal, ScrollParallaxFrame } from './MotionPrimitives'
import type { Locale } from '@/lib/i18n'

export function InteractiveAbout({
  locale,
  quote,
  aboutTitle,
  aboutBody,
  aboutImage,
  sections,
}: {
  locale: Locale
  quote: string
  aboutTitle: string
  aboutBody: string
  aboutImage: string | null
  sections: { eyebrow: string; title: string; body: string }[]
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = sections[activeIdx] || sections[0]

  return (
    <section
      id="about"
      className="scroll-mt-20 w-full bg-[#f5f4f8] py-20 text-[#0d0719] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ReversibleReveal>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="font-mono-label flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#311273]">
                <span className="h-[1px] w-7 bg-[#311273]" />
                <span>{locale === 'vi' ? '01 — Câu chuyện' : '01 — Philosophy'}</span>
              </div>

              <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {aboutTitle}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#3c354c] sm:text-lg">
                {aboutBody}
              </p>

              <blockquote className="mt-6 border-l-2 border-[#311273] pl-5 text-base font-semibold italic text-[#170b30] sm:text-lg">
                “{quote}”
              </blockquote>

              {/* Architectural Line Tabs */}
              {sections.length > 0 && current && (
                <div className="mt-9 border-t border-black/15 pt-6">
                  <div className="flex flex-wrap gap-6 border-b border-black/10">
                    {sections.map((s, idx) => {
                      const isActive = activeIdx === idx
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={`relative pb-3 font-mono-label text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#0d0719]'
                              : 'text-[#6c647d] hover:text-[#0d0719]'
                          }`}
                        >
                          <span>
                            0{idx + 1} / {s.eyebrow}
                          </span>
                          {isActive && (
                            <motion.span
                              layoutId="about-underline-tab"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#311273]"
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-5 min-h-[104px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeIdx}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22 }}
                      >
                        <h3 className="font-display text-xl font-bold text-[#0d0719]">
                          {current.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#453d56]">
                          {current.body}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <ScrollParallaxFrame className="aspect-[4/3] w-full border border-black/10 bg-[#170b30]">
                {aboutImage && (
                  <Image
                    src={aboutImage}
                    alt={aboutTitle}
                    fill
                    className="object-cover"
                  />
                )}
              </ScrollParallaxFrame>
              <div className="mt-3 flex items-center justify-between border-b border-black/15 pb-3 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#453d56]">
                <span>Picknis Training Hub | Pickleball Vietnam</span>
                <span>VIETNAM</span>
              </div>
            </div>
          </div>
        </ReversibleReveal>
      </div>
    </section>
  )
}
