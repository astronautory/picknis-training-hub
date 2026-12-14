'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { PicknisLogo } from './PicknisLogo'
import { LanguageToggle } from './LanguageToggle'
import { UI_COPY, type Locale } from '@/lib/i18n'

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const t = UI_COPY[locale]

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setProgress(0)
        return
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/development', label: t.nav.development },
    { href: '/community', label: t.nav.community },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#170b30]/95 backdrop-blur-md">
      {/* Top mint scroll progress bar */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-[#b4fff3] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <PicknisLogo size="sm" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#b4fff3]' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle locale={locale} />
          <Link
            href="/contact"
            className="bg-[#b4fff3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#170b30] transition-colors hover:bg-white"
          >
            {t.cta.joinSession}
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle locale={locale} />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 text-white hover:text-[#b4fff3]"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#170b30] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`py-2 text-base font-medium ${
                    active ? 'text-[#b4fff3]' : 'text-white/85'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-[#b4fff3] px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-[#170b30]"
            >
              {t.cta.joinSession}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
