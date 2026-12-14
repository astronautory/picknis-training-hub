import React from 'react'
import Link from 'next/link'
import { MessageCircle, Mail } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from './SocialIcons'
import { PicknisLogo } from './PicknisLogo'
import { UI_COPY, type Locale } from '@/lib/i18n'
import { buildWhatsappUrl } from '@/lib/urls'

export function Footer({
  locale,
  siteSettings,
}: {
  locale: Locale
  siteSettings: {
    siteName?: string | null
    email?: string | null
    phoneDisplay?: string | null
    whatsappNumber?: string | null
    whatsappPrefill?: string | null
    instagramUrl?: string | null
    instagramHandle?: string | null
    facebookUrl?: string | null
  }
}) {
  const t = UI_COPY[locale]
  const waUrl = buildWhatsappUrl(
    siteSettings.whatsappNumber || '84938737748',
    siteSettings.whatsappPrefill,
  )

  return (
    <footer className="border-t border-white/15 bg-[#07030f] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <a href="/#top" className="inline-block">
              <PicknisLogo size="sm" />
            </a>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/60">
              {t.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono-label text-xs font-semibold text-white/85 transition-colors hover:border-[#b4fff3] hover:text-[#b4fff3]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#b4fff3]" />
              WhatsApp
            </a>
            {siteSettings.instagramUrl && (
              <a
                href={siteSettings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono-label text-xs font-semibold text-white/85 transition-colors hover:border-[#b4fff3] hover:text-[#b4fff3]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#b4fff3]" />
                {siteSettings.instagramHandle || '@picknis.pb'}
              </a>
            )}
            {siteSettings.facebookUrl && (
              <a
                href={siteSettings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono-label text-xs font-semibold text-white/85 transition-colors hover:border-[#b4fff3] hover:text-[#b4fff3]"
              >
                <FacebookIcon className="h-3.5 w-3.5 text-[#b4fff3]" />
                Facebook
              </a>
            )}
            <a
              href={`mailto:${siteSettings.email || 'picknis.pb@gmail.com'}`}
              className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono-label text-xs font-semibold text-white/85 transition-colors hover:border-[#b4fff3] hover:text-[#b4fff3]"
            >
              <Mail className="h-3.5 w-3.5 text-[#b4fff3]" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 font-mono-label text-[11px] text-white/45 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Picknis Training Hub | Pickleball Vietnam.{' '}
            {t.footer.rights}
          </span>
          <div className="flex items-center gap-4">
            <a href="/#top" className="hover:text-white">
              ↑ TOP
            </a>
            <Link href="/admin" className="text-[#b4fff3]/80 hover:text-[#b4fff3]">
              {t.nav.cmsAdmin} →
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
