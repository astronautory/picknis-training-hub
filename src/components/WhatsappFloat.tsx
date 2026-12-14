import React from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsappUrl } from '@/lib/urls'
import type { Locale } from '@/lib/i18n'

export function WhatsappFloat({
  locale,
  whatsappNumber,
  whatsappPrefill,
  enabled,
}: {
  locale: Locale
  whatsappNumber?: string | null
  whatsappPrefill?: string | null
  enabled?: boolean | null
}) {
  if (enabled === false) return null

  const url = buildWhatsappUrl(whatsappNumber || '84938737748', whatsappPrefill)

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 border border-[#0d0719]/20 bg-[#b4fff3] px-4 py-3 font-mono-label text-xs font-bold uppercase tracking-wider text-[#0d0719] shadow-xl shadow-black/50 transition-transform hover:-translate-y-0.5 hover:bg-white"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">
        {locale === 'vi' ? 'WhatsApp DM' : 'WhatsApp DM'}
      </span>
    </a>
  )
}
