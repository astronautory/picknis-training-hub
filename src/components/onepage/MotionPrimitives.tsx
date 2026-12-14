'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Bi-directional reveal: animates in on scroll down and reverses when scrolled out.
 */
export function ReversibleReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Scroll-scrubbed divider line: grows from 0 -> 100% as you scroll through the section,
 * and rewinds smoothly when scrolling back up.
 */
export function ScrollScrubLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end 30%'],
  })

  return (
    <div ref={ref} className={`h-[1px] w-full bg-white/10 overflow-hidden ${className}`}>
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
        className="h-full w-full bg-gradient-to-r from-[#7540e6] via-[#b4fff3] to-[#b4fff3]"
      />
    </div>
  )
}

/**
 * Scroll-scrubbed parallax media frame: image shifts and scales smoothly with scroll
 * in both directions.
 */
export function ScrollParallaxFrame({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [-24, 24])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.01, 1.08])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Scroll-scrubbed horizontal drift text band.
 */
export function ScrollScrubHeading({
  children,
  direction = 'left',
  className = '',
}: {
  children: React.ReactNode
  direction?: 'left' | 'right'
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? [28, -28] : [-28, 28],
  )
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.25, 1, 1, 0.35])

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div style={{ x, opacity }} className={className}>
        {children}
      </motion.div>
    </div>
  )
}

export function StaggerGrid({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MarqueeBanner({ items }: { items: string[] }) {
  const repeated = [...items, ...items]
  return (
    <div className="w-full overflow-hidden border-y border-white/10 bg-[#120826] py-3 select-none">
      <div className="animate-ticker items-center gap-10">
        {repeated.map((text, idx) => (
          <span
            key={idx}
            className="font-mono-label inline-flex items-center gap-10 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.25em] text-white/70"
          >
            <span>{text}</span>
            <span className="h-1 w-1 bg-[#b4fff3]" />
          </span>
        ))}
      </div>
    </div>
  )
}
