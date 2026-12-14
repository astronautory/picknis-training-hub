'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, MessageCircle } from 'lucide-react'
import { PicknisLogo } from '@/components/PicknisLogo'

export function HeroAnimatedContent({
  locationLabel,
  subline1,
  subline2,
  subline3,
  joinLabel,
  exploreLabel,
  waUrl,
  heroVideoUrl,
  heroPosterUrl,
  stats,
}: {
  locationLabel: string
  subline1: string
  subline2: string
  subline3: string
  joinLabel: string
  exploreLabel: string
  waUrl: string
  heroVideoUrl?: string | null
  heroPosterUrl?: string | null
  stats: { id?: string | null; value: string; label: string }[]
}) {
  const heroRef = useRef<HTMLElement>(null)
  const [activeLine, setActiveLine] = useState(2)
  const [pausedCycle, setPausedCycle] = useState(false)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  // Continuous bi-directional scroll scrub: advances down, rewinds up
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const mediaOpacity = useTransform(scrollYProgress, [0, 1], [0.42, 0.12])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  useEffect(() => {
    if (pausedCycle) return
    const timer = setInterval(() => {
      setActiveLine((prev) => (prev + 1) % 3)
    }, 2800)
    return () => clearInterval(timer)
  }, [pausedCycle])

  const lines = [subline1, subline2, subline3]

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#0b0518]"
    >
      <motion.div
        style={{ scale: mediaScale, opacity: mediaOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        {heroVideoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={heroPosterUrl || '/images/hero-poster.png'}
            className="h-full w-full object-cover"
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={heroPosterUrl || '/images/hero-poster.png'}
            alt="Picknis Training Hub"
            fill
            className="object-cover"
            priority
          />
        )}
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0518]/75 via-[#170b30]/55 to-[#0d0719]" />

      {/* Center Editorial Composition */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start justify-center px-4 py-20 sm:px-8 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono-label mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#b4fff3]"
        >
          <span className="h-[1px] w-8 bg-[#b4fff3]" />
          <span>Picknis Training Hub | Pickleball Vietnam</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <PicknisLogo size="lg" />
        </motion.div>

        <div className="mt-8 grid w-full items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12">
          {/* Kinetic Masked 3-Line Spotlight Statement */}
          <div
            className="space-y-2.5 lg:col-span-7"
            onMouseLeave={() => setPausedCycle(false)}
          >
            {lines.map((line, idx) => {
              const isHighlighted = activeLine === idx
              return (
                <div key={idx} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => {
                      setPausedCycle(true)
                      setActiveLine(idx)
                    }}
                    className={`group flex items-center gap-4 border-l-2 pl-4 transition-all duration-300 ${
                      isHighlighted
                        ? 'border-[#b4fff3] translate-x-1.5'
                        : 'border-white/15 translate-x-0 hover:border-[#b4fff3]/60'
                    }`}
                  >
                    <span
                      className={`font-mono-label text-[11px] font-bold transition-colors duration-300 ${
                        isHighlighted ? 'text-[#b4fff3]' : 'text-white/35'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <p
                      className={`font-display text-xl font-bold leading-snug transition-colors duration-300 sm:text-2xl lg:text-[28px] ${
                        isHighlighted
                          ? 'text-[#b4fff3]'
                          : 'text-white/75 group-hover:text-white'
                      }`}
                    >
                      {line}
                    </p>
                  </motion.div>
                </div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end"
          >
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 bg-[#b4fff3] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#0d0719] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              {joinLabel}
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 px-7 py-4 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b4fff3] hover:text-[#b4fff3]"
            >
              {exploreLabel}
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/15 px-5 py-4 text-xs font-bold uppercase tracking-widest text-white/85 transition-colors hover:border-[#b4fff3] hover:text-[#b4fff3]"
            >
              <MessageCircle className="h-4 w-4 text-[#b4fff3]" />
              DM
            </a>
          </motion.div>
        </div>

        <p className="font-mono-label mt-6 text-[11px] uppercase tracking-[0.2em] text-white/45">
          {locationLabel}
        </p>
      </motion.div>

      {/* Full-Width Architectural Stats Band */}
      {stats.length > 0 && (
        <div className="relative z-10 w-full border-t border-white/15 bg-[#0a0514]/90 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat, idx) => (
              <div
                key={stat.id || idx}
                className="group border-b border-r border-white/10 px-5 py-5 transition-colors hover:bg-white/[0.04] last:border-r-0 lg:border-b-0"
              >
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#b4fff3] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-white/65">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
