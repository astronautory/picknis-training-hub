'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CalendarCheck, ExternalLink, MessageCircle, Settings } from 'lucide-react'
import { UI_COPY, type Locale } from '@/lib/i18n'

export function CrmBookingEmbed({
  locale,
  title,
  subtitle,
  mode,
  embedUrl,
  embedHtml,
  height,
  whatsappNumber,
  programs,
}: {
  locale: Locale
  title?: string | null
  subtitle?: string | null
  mode?: string | null
  embedUrl?: string | null
  embedHtml?: string | null
  height?: number | null
  whatsappNumber?: string | null
  programs: { slug: string; title: string }[]
}) {
  const t = UI_COPY[locale].contact
  const htmlContainerRef = useRef<HTMLDivElement>(null)
  const [selectedProgram, setSelectedProgram] = useState(programs[0]?.title || '1-on-1 Coaching')
  const [playerName, setPlayerName] = useState('')
  const [preferredTime, setPreferredTime] = useState('')
  const [notes, setNotes] = useState('')

  const frameHeight = height && height >= 320 ? height : 640

  useEffect(() => {
    const onSelectProgram = (ev: Event) => {
      const custom = ev as CustomEvent<string>
      if (custom.detail) {
        setSelectedProgram(custom.detail)
      }
    }
    window.addEventListener('picknis:select-program', onSelectProgram)
    return () => window.removeEventListener('picknis:select-program', onSelectProgram)
  }, [])

  useEffect(() => {
    if (mode !== 'html_code' || !embedHtml || !htmlContainerRef.current) return
    const container = htmlContainerRef.current
    container.innerHTML = embedHtml

    // Re-execute any embedded <script> tags provided by CRM widgets
    const scripts = Array.from(container.querySelectorAll('script'))
    for (const oldScript of scripts) {
      const newScript = document.createElement('script')
      Array.from(oldScript.attributes).forEach((attr) =>
        newScript.setAttribute(attr.name, attr.value),
      )
      newScript.text = oldScript.textContent || ''
      oldScript.parentNode?.replaceChild(newScript, oldScript)
    }
  }, [mode, embedHtml])

  if (mode === 'disabled') {
    return null
  }

  const hasIframe = mode !== 'html_code' && Boolean(embedUrl && embedUrl.trim())
  const hasHtml = mode === 'html_code' && Boolean(embedHtml && embedHtml.trim())

  const handleQuickWhatsappBooking = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanNum = (whatsappNumber || '84938737748').replace(/\D/g, '')
    const lines =
      locale === 'vi'
        ? [
            'Chào Picknis! Mình muốn đặt lịch tập:',
            `- Chương trình: ${selectedProgram}`,
            playerName ? `- Họ tên: ${playerName}` : null,
            preferredTime ? `- Thời gian mong muốn: ${preferredTime}` : null,
            notes ? `- Ghi chú: ${notes}` : null,
          ]
        : [
            "Hi Picknis! I'd like to submit a booking request:",
            `- Program: ${selectedProgram}`,
            playerName ? `- Name: ${playerName}` : null,
            preferredTime ? `- Preferred schedule: ${preferredTime}` : null,
            notes ? `- Notes: ${notes}` : null,
          ]

    const msg = encodeURIComponent(lines.filter(Boolean).join('\n'))
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="flex h-full flex-col border border-white/15 bg-[#140926] p-6 text-white sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <span className="font-mono-label inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4fff3]">
            <CalendarCheck className="h-3.5 w-3.5" />
            CRM BOOKING
          </span>
          <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {title || (locale === 'vi' ? 'Đăng ký lịch tập' : 'Booking Request')}
          </h3>
          {subtitle && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {hasIframe && (
        <div className="w-full overflow-hidden border border-white/15 bg-white">
          <iframe
            src={embedUrl!.trim()}
            title={title || 'CRM Booking Request'}
            className="w-full border-0"
            style={{ height: `${frameHeight}px` }}
            loading="lazy"
            allow="clipboard-write; geolocation"
          />
        </div>
      )}

      {hasHtml && (
        <div
          ref={htmlContainerRef}
          className="w-full overflow-hidden border border-white/15 bg-white p-2 text-[#170b30]"
          style={{ minHeight: `${Math.min(frameHeight, 480)}px` }}
        />
      )}

      {!hasIframe && !hasHtml && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-dashed border-[#b4fff3]/35 bg-[#b4fff3]/[0.05] p-5">
            <div className="flex items-start gap-3">
              <Settings className="mt-0.5 h-5 w-5 shrink-0 text-[#b4fff3]" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  {t.embedPlaceholderTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  {t.embedPlaceholderDesc}
                </p>
                <Link
                  href="/admin/globals/site-settings"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#b4fff3] transition-colors hover:bg-white/20"
                >
                  {t.openCmsSettings}
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <form onSubmit={handleQuickWhatsappBooking} className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#b4fff3]">
              {t.quickWhatsappPrompt}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/80">
                  {locale === 'vi' ? 'Họ và tên' : 'Your Name'}
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder={locale === 'vi' ? 'Nhập tên của bạn' : 'Enter your name'}
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#b4fff3]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-white/80">
                  {locale === 'vi' ? 'Chương trình quan tâm' : 'Program'}
                </label>
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#120826] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#b4fff3]"
                >
                  {programs.map((p) => (
                    <option key={p.slug} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value={locale === 'vi' ? 'Giao lưu / Giải đấu' : 'Social / Tournament'}>
                    {locale === 'vi' ? 'Giao lưu / Giải đấu' : 'Social / Tournament'}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/80">
                {locale === 'vi' ? 'Khung giờ mong muốn' : 'Preferred Day & Time'}
              </label>
              <input
                type="text"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                placeholder={
                  locale === 'vi'
                    ? 'Ví dụ: Tối thứ 3 & thứ 5 (19:00 - 21:00)'
                    : 'e.g. Tue & Thu evenings (7-9 PM)'
                }
                className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#b4fff3]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/80">
                {locale === 'vi' ? 'Trình độ / Ghi chú' : 'Skill Level / Notes'}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  locale === 'vi'
                    ? 'Ví dụ: Mới chơi 2 tháng, muốn học kiểm soát lưới và footwork'
                    : 'e.g. Playing for 2 months, looking for kitchen control & footwork'
                }
                className="w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#b4fff3]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#b4fff3] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0c0618] transition-colors hover:bg-white cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              {t.whatsappButton}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
