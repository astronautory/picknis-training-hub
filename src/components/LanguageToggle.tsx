'use client'

import React, { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { Locale } from '@/lib/i18n'

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const switchLocale = async (nextLocale: Locale) => {
    if (nextLocale === locale) return
    await fetch('/api/locale', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locale: nextLocale }),
    })
    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <div
      className="inline-flex items-center border border-white/20 bg-white/5 p-0.5 font-mono-label text-[11px] font-bold tracking-wider"
      role="group"
      aria-label="Language switch"
    >
      <button
        type="button"
        disabled={isPending}
        onClick={() => switchLocale('en')}
        className={`px-2.5 py-1 transition-colors cursor-pointer ${
          locale === 'en'
            ? 'bg-[#b4fff3] text-[#0d0719]'
            : 'text-white/75 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() => switchLocale('vi')}
        className={`px-2.5 py-1 transition-colors cursor-pointer ${
          locale === 'vi'
            ? 'bg-[#b4fff3] text-[#0d0719]'
            : 'text-white/75 hover:text-white'
        }`}
      >
        VI
      </button>
    </div>
  )
}
