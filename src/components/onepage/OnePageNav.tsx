'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { PicknisLogo } from '@/components/PicknisLogo'
import { LanguageToggle } from '@/components/LanguageToggle'
import type { Locale } from '@/lib/i18n'

const SECTION_LINKS = {
  en: [
    { id: 'about', label: 'Story' },
    { id: 'system', label: 'System' },
    { id: 'programs', label: 'Programs' },
    { id: 'coaches', label: 'Coaches' },
    { id: 'community', label: 'Events' },
    { id: 'book', label: 'Book' },
  ],
  vi: [
    { id: 'about', label: 'Giới thiệu' },
    { id: 'system', label: 'Hệ thống' },
    { id: 'programs', label: 'Gói tập' },
    { id: 'coaches', label: 'HLV' },
    { id: 'community', label: 'Sự kiện' },
    { id: 'book', label: 'Đặt lịch' },
  ],
}

export function OnePageNav({ locale }: { locale: Locale }) {
  const [activeId, setActiveId] = useState<string>('top')
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  const links = SECTION_LINKS[locale]

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(
        docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0,
      )

      const offsets = links.map((l) => {
        const el = document.getElementById(l.id)
        if (!el) return { id: l.id, top: Infinity }
        return { id: l.id, top: el.getBoundingClientRect().top }
      })

      const passed = offsets.filter((o) => o.top <= 160)
      if (passed.length > 0) {
        setActiveId(passed[passed.length - 1].id)
      } else {
        setActiveId('top')
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [links])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0d0719]/90 backdrop-blur-md">
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-[#b4fff3] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <a
          href="/#top"
          onClick={() => setOpen(false)}
          className="flex items-center transition-opacity hover:opacity-85"
        >
          <PicknisLogo size="sm" />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className={`relative py-1 font-mono-label text-xs uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-[#b4fff3]' : 'text-white/65 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#b4fff3]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageToggle locale={locale} />
          <a
            href="/#book"
            className="bg-[#b4fff3] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-[#0d0719] transition-colors hover:bg-white"
          >
            {locale === 'vi' ? 'Đặt lịch' : 'Book Now'}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle locale={locale} />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 text-white hover:text-[#b4fff3]"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0d0719] px-4 py-4 md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {links.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className={`border px-3.5 py-2.5 font-mono-label text-xs uppercase tracking-wider ${
                  activeId === item.id
                    ? 'border-[#b4fff3] bg-[#b4fff3]/10 text-[#b4fff3]'
                    : 'border-white/10 bg-white/[0.03] text-white/85'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="/#book"
            onClick={() => setOpen(false)}
            className="mt-3 block bg-[#b4fff3] px-4 py-3 text-center text-xs font-bold uppercase tracking-widest text-[#0d0719]"
          >
            {locale === 'vi' ? 'Đặt lịch tập ngay' : 'Book a Session'}
          </a>
        </div>
      )}
    </header>
  )
}
